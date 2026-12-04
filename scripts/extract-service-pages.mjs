import fs from "fs";
import path from "path";

const root = "src/app";
const files = [
  ["company-formation", "services/company-formation-in-dubai-experts/page.tsx", "/services/company-formation-in-dubai-experts/"],
  ["pro-services", "services/pro-services-dubai/page.tsx", "/services/pro-services-dubai/"],
  ["visa-services", "services/visa-services-dubai/page.tsx", "/services/visa-services-dubai/"],
  ["accounting", "services/accounting-bookkeeping/page.tsx", "/services/accounting-bookkeeping/"],
  ["attestation", "services/attestation-translation-dubai/page.tsx", "/services/attestation-translation-dubai/"],
  ["mainland", "dubai-mainland/page.tsx", "/dubai-mainland/"],
  ["free-zone", "dubai-free-zone-business-setup/page.tsx", "/dubai-free-zone-business-setup/"],
  ["offshore", "dubai-offshore-company-formation/page.tsx", "/dubai-offshore-company-formation/"],
  ["banking", "banking/page.tsx", "/banking/"],
];

function extractObject(src, fromIndex) {
  const j = src.indexOf("{", fromIndex);
  if (j < 0) return null;
  let depth = 0;
  let inStr = false;
  let q = "";
  let esc = false;
  for (let k = j; k < src.length; k++) {
    const c = src[k];
    if (inStr) {
      if (esc) {
        esc = false;
        continue;
      }
      if (c === "\\") {
        esc = true;
        continue;
      }
      if (c === q) inStr = false;
      continue;
    }
    if (c === '"' || c === "'" || c === "`") {
      inStr = true;
      q = c;
      continue;
    }
    if (c === "{") depth++;
    else if (c === "}") {
      depth--;
      if (depth === 0) return src.slice(j, k + 1);
    }
  }
  return null;
}

function meta(src, key) {
  const re = new RegExp(key + ":\\s*(?:\\{[\\s\\S]*?absolute:\\s*)?[\"']([^\"']+)[\"']");
  const m = src.match(re);
  return m?.[1] ?? "";
}

const out = {};
for (const [id, rel, p] of files) {
  const src = fs.readFileSync(path.join(root, rel), "utf8");
  const metaTitle = meta(src, "title");
  const metaDescription = meta(src, "description");
  const m = src.match(/const (?:page|data)\s*(?::\s*ServicePageData)?\s*=\s*/);
  if (!m) {
    console.error("FAIL find", id);
    continue;
  }
  const obj = extractObject(src, m.index + m[0].length - 1);
  if (!obj) {
    console.error("FAIL extract", id);
    continue;
  }
  let jsonish = obj
    .replace(/media\s*:\s*[A-Za-z_][\w]*,?/g, "")
    .replace(/(?:,\s*)?\bmedia\b\s*,?/g, ",")
    .replace(/whatsappMessages\.general/g, '"Hi I am interested in starting a company in Dubai. Please share details about cost, process, and timeline."')
    .replace(/whatsappMessages\.banking/g, '"Hi I need help with opening a bank account in Dubai. Can you assist me?"')
    .replace(/whatsappMessages\.pro/g, '"Hi I have a query about PRO services in Dubai."')
    .replace(/,\s*,+/g, ",")
    .replace(/,\s*([}\]])/g, "$1");
  const linksSrc = fs.readFileSync("src/content/service-links.ts", "utf8");
  const linksObj = linksSrc.slice(linksSrc.indexOf("{"), linksSrc.lastIndexOf("}") + 1).replace(/ as const/, "").replace(/,\s*}/g, "}");
  let parsed;
  try {
    parsed = Function("l", `return (${jsonish})`)(Function(`return (${linksObj})`)());
  } catch (e) {
    console.error("PARSE", id, e.message);
    fs.writeFileSync(`C:/Users/User/AppData/Local/Temp/cms-${id}.txt`, jsonish.slice(0, 2000));
    continue;
  }
  delete parsed.media;
  out[id] = { id, path: p, metaTitle, metaDescription, ...parsed };
  console.log("OK", id);
}

fs.mkdirSync("src/lib/cms/seed", { recursive: true });
fs.writeFileSync("src/lib/cms/seed/service-pages.json", JSON.stringify(out, null, 2));
console.log("wrote", Object.keys(out).length);
