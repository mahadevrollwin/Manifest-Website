import Link from "next/link";
import { redirect } from "next/navigation";
import { isCmsAuthenticated, cmsPasswordConfigured } from "@/lib/cms/auth";
import { loadCmsDocument, cmsStorageCanWrite, cmsStorageMode } from "@/lib/cms/store";
import { cmsAdminSections } from "@/lib/cms/sections";

export default async function AdminDashboardPage() {
  if (!(await isCmsAuthenticated())) redirect("/admin/login/");
  const doc = await loadCmsDocument();
  const storage = cmsStorageMode();
  const canPublish = cmsStorageCanWrite();

  const storageLabel =
    storage === "blob"
      ? "Vercel Blob (live)"
      : storage === "redis"
        ? "Redis / KV (live)"
        : storage === "github"
          ? "GitHub cms-data branch"
          : "Local only";

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl text-olive-deep">Dashboard</h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft">
          Edit any section, then click <strong>Publish changes</strong>. Published content is stored durably and the
          live site cache is invalidated so visitors see updates without a redeploy.
        </p>
      </div>

      <dl className="grid gap-4 sm:grid-cols-3">
        <div className="border border-olive-deep/10 bg-white p-4">
          <dt className="text-xs tracking-wide text-ink-soft uppercase">Storage</dt>
          <dd className="mt-1 font-semibold">{storageLabel}</dd>
        </div>
        <div className="border border-olive-deep/10 bg-white p-4">
          <dt className="text-xs tracking-wide text-ink-soft uppercase">Last publish</dt>
          <dd className="mt-1 font-semibold">
            {doc.updatedAt === new Date(0).toISOString()
              ? "Using built-in defaults"
              : new Date(doc.updatedAt).toLocaleString()}
          </dd>
        </div>
        <div className="border border-olive-deep/10 bg-white p-4">
          <dt className="text-xs tracking-wide text-ink-soft uppercase">Auth</dt>
          <dd className="mt-1 font-semibold">{cmsPasswordConfigured() ? "CMS_PASSWORD set" : "Set CMS_PASSWORD"}</dd>
        </div>
      </dl>

      {!canPublish && (
        <p className="border border-amber-700/30 bg-amber-50 p-4 text-sm text-amber-950">
          <strong>Publishing is not enabled yet on this deployment.</strong> Do one of the following, then redeploy:
          <br />
          1. Vercel → <strong>Storage → Create → Blob</strong> (adds <code>BLOB_READ_WRITE_TOKEN</code>), or
          <br />
          2. Add <code>CMS_GITHUB_TOKEN</code> = a GitHub fine-grained PAT with <strong>Contents: Read and write</strong>{" "}
          on this repository.
        </p>
      )}

      {!cmsPasswordConfigured() && (
        <p className="border border-amber-700/30 bg-amber-50 p-4 text-sm text-amber-950">
          Add <code>CMS_PASSWORD</code> (and <code>CMS_SECRET</code>) in Vercel env vars.
        </p>
      )}

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {cmsAdminSections.map((s) => (
          <Link
            key={s.id}
            href={`/admin/edit/${s.id}/`}
            className="border border-olive-deep/10 bg-white p-4 transition hover:border-champagne"
          >
            <h2 className="font-semibold text-olive-deep">{s.label}</h2>
            <p className="mt-1 text-sm text-ink-soft">{s.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
