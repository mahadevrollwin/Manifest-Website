export type Post = {
  slug: string;
  title: string;
  date: string;
  category: string;
  image: string;
  description: string;
  excerpt: string;
  readingMinutes: number;
  html: string;
  /** Posts imported from the original site keep their root-level URL (/slug/). New posts live under /blog/[slug]/. */
  legacyPath?: boolean;
  /** Set by the CMS when the post is added or edited. */
  updatedAt?: string;
  /** ISO time a scheduled post goes live. Missing means it is live as soon as it is published. */
  publishAt?: string;
  /** Automatic Arabic translation, attached by getCms(). A hand-written one in posts-ar.ts wins over it. */
  ar?: PostAr;
};

/** Arabic version of a post. Fields left out fall back to the English post. */
export type PostAr = Partial<Pick<Post, "title" | "description" | "excerpt" | "category" | "html">>;

export const posts: Post[] = [
  {
    slug: "mainland-vs-free-zone-dubai-which-is-right-for-your-business",
    title: "Mainland vs Free Zone in Dubai: Which Is Right for Your Business?",
    date: "2026-11-26",
    category: "Business Setup",
    image: "/images/dubai-marina.jpg",
    description:
      "Mainland or free zone? Compare ownership, where you can trade, office rules, visas and corporate tax so you can choose the right Dubai company structure with confidence.",
    excerpt:
      "Where you set up decides who you can sell to, how many visas you can sponsor and how your office works. Here is how to choose between mainland and free zone.",
    readingMinutes: 6,
    html: `<p>It is one of the first questions every founder asks: should I set up on the mainland or in a free zone? Both are legitimate, both let you own your company, and both can be the right answer. The difference is in <em>who you plan to sell to</em>, <em>where your team will work</em> and <em>how you plan to grow</em>.</p>
<h2>The short version</h2>
<ul>
<li><strong>Choose mainland</strong> if most of your customers are in the UAE, you want to work directly with government or large local clients, or you need a physical office or shop anywhere in Dubai.</li>
<li><strong>Choose a free zone</strong> if you serve customers abroad or online, want a fast and lean setup, or run a business that benefits from a specific zone, such as trading, media or technology.</li>
</ul>
<p>Most people know which side they lean towards once they answer one question: <strong>where do my customers pay me from?</strong></p>
<h2>1. Ownership</h2>
<p>For most commercial and professional activities, you can own 100% of a company on the mainland and in a free zone. A small number of activities still carry ownership conditions on the mainland, and we check yours at the start so there are no surprises later.</p>
<h2>2. Where you can trade</h2>
<p>This is the biggest difference.</p>
<ul>
<li><strong>Mainland companies</strong> can trade anywhere in the UAE and work directly with government entities and local clients.</li>
<li><strong>Free zone companies</strong> trade freely inside their zone and internationally. Selling directly to customers on the UAE mainland usually needs a local distributor, a branch or an additional permit.</li>
</ul>
<p>If you start in a free zone and later find your customers are mostly local, you can add a mainland licence or branch. It is better to plan this from day one than to restructure later.</p>
<h2>3. Office and premises</h2>
<p>Free zones offer flexible packages, from a flexi-desk for a lean start to private offices as you grow. Mainland licences generally need a registered office address in Dubai, and the type of office depends on your activity. If your business needs a shop, showroom or warehouse, mainland is usually the natural fit.</p>
<h2>4. Visas</h2>
<p>Both routes allow you to sponsor residence visas for yourself, partners and employees. In a free zone, the number of visas usually depends on the package and office type you choose. On the mainland, it depends on your office space and activity. Either way, we map out your visa needs before you pick a licence, so you do not outgrow it in six months.</p>
<h2>5. Corporate tax</h2>
<p>Every company in the UAE, including free zone companies, must register for corporate tax and file a return. A Qualifying Free Zone Person pays 0% on qualifying income and 9% on other taxable income. Whether you qualify depends on your activity and how you earn revenue, so it is worth confirming before you decide.</p>
<h2>6. Setup speed and cost</h2>
<p>Free zones are often quicker and simpler to set up, with fixed packages. Mainland setup involves more approvals, but gives you more flexibility. Costs depend on the jurisdiction, licence type, office option and number of visas, so we give you an itemised quote before you commit rather than a headline price.</p>
<h2>A quick way to decide</h2>
<ol>
<li>List your first ten customers and where they are based.</li>
<li>Decide whether you need a shop, showroom or client-facing office.</li>
<li>Count the visas you will need in year one.</li>
<li>Check whether you will bid for government or large local contracts.</li>
</ol>
<p>If most of your answers point to the UAE, start with the mainland. If they point abroad or online, a free zone is usually simpler. If the answers are mixed, that is exactly what a short consultation is for.</p>
<h2>Where to go from here</h2>
<p>Read more about <a href="/dubai-mainland/">Dubai mainland company setup</a> and <a href="/dubai-free-zone-business-setup/">free zone company setup</a>, or <a href="/contact-us/">talk to an adviser</a>. We compare both options for your exact business and recommend the one that fits, not the one that is easiest to sell.</p>`,
  },
  {
    legacyPath: true,
    "slug": "how-foreigners-can-start-a-business-in-dubai-a-complete-guide-2026",
    "title": "How Foreigners Can Start a Business in Dubai: A Complete Guide (2026)",
    "date": "2026-07-24",
    "category": "Company Formation",
    "image": "/images/blog-foreigners.jpg",
    "description": "Planning Dubai company formation as a foreigner? Learn the complete step-by-step process, costs, company structures, licensing, visas and expert guidance to start your business successfully in Dubai.",
    "excerpt": "Mainland, free zone, or offshore? Everything foreign entrepreneurs need to know to register a company in Dubai with confidence.",
    "readingMinutes": 6,
    "html": "<p>If you've ever daydreamed about running your own business from a city with zero personal income tax, world-class infrastructure, and a passport stamp that opens doors across the Middle East, Africa, and Asia — Dubai has probably crossed your mind. And you're not alone. Every year, thousands of entrepreneurs from India, the UK, Europe, and beyond pack up their laptops and their ambitions and head to the UAE to build something new.</p>\n<p>But here's the honest truth: <a href=\"/services/company-formation-in-dubai-experts/\"><strong>Dubai company formation</strong></a> looks simpler on Instagram than it feels when you're staring at a stack of paperwork, trying to figure out the difference between a free zone and a mainland license. The good news? Once you understand how the system works, starting a business here is genuinely one of the most foreigner-friendly processes around — no local sponsor required in most cases, and no red tape that drags on for a year. Just a clear path, if you know which one to take.</p>\n<h2>Why Dubai, Really?</h2>\n<p>Before the \"how,\" it's worth pausing on the \"why,\" because it shapes everything that follows.</p>\n<p>Dubai isn't just tax-friendly (0% personal income tax, and corporate tax that's still competitive at 9% above a certain profit threshold). It sits strategically between three continents, so if you're selling to Europe, Africa, or Asia, you're rarely more than an eight-hour flight from your customers. Add a government genuinely obsessed with attracting foreign investment — hence 100% foreign ownership in nearly every sector now — and you see why <strong>business setup in Dubai</strong> has become such a magnet for entrepreneurs. It's not magic. It's policy, deliberately designed to make this easy for you.</p>\n<h2>Step 1: Decide Where You'll Actually Operate</h2>\n<p>This is the single biggest decision in the process, and the one most first-timers get wrong. Dubai gives you three broad options:</p>\n<p><strong>Mainland </strong><a href=\"/services/company-formation-in-dubai-experts/\"><strong>company formation</strong></a> lets you trade freely anywhere in the UAE, bid for government contracts, and open physical shops or offices wherever you like. If your business depends on walk-in customers, local trading, or government work, this is your lane. Thanks to recent reforms, most mainland activities now allow full foreign ownership — the old requirement of a 51% local Emirati partner is largely a thing of the past.</p>\n<p><strong>Free zone </strong><a href=\"/services/company-formation-in-dubai-experts/\"><strong>company formation</strong></a> is the classic choice for consultants, e-commerce sellers, tech startups, and import-export businesses. There are more than 40 free zones across the UAE (think DMCC, IFZA, Dubai South, DIFC), each with its own specialties, and each offering 100% foreign ownership, full profit repatriation, and often faster, cheaper setup. The trade-off: free zone companies typically can't trade directly within the UAE mainland without extra licensing — fine if your customers are international, less fine if they're local.</p>\n<p><strong>Offshore companies</strong> suit those who want a UAE corporate structure purely for holding assets, international trading, or tax planning — without a physical office or the ability to trade inside the UAE itself.</p>\n<p>There's no universally \"best\" option — it depends on who your customers are and what you're selling. This is usually the first conversation we have with clients at Manifest Business Services, because getting it wrong means paying to restructure later.</p>\n<h2>Step 2: Choose Your Business Activity and Trade Name</h2>\n<p>Every UAE license is tied to a specific business activity — consulting, trading, marketing, IT services, and so on — and this choice determines which authority you register with and what documentation you'll need. The UAE maintains an extensive list of approved activities, and picking the right one (or combination) matters more than people expect, since it affects your license cost and future flexibility.</p>\n<p>Alongside this, you'll reserve a trade name. The rules are fairly simple: no offensive language, no references to religious or political entities, and if you're using your own name, it generally needs to reflect the full name, not initials.</p>\n<h2>Step 3: Apply for Initial Approval and Draft Your MOA</h2>\n<p>Once your activity and structure are locked in, you'll apply for initial approval from the Department of Economy and Tourism (for mainland) or the relevant free zone authority. This is essentially the government saying \"no objection\" to you starting this business.</p>\n<p>For most company types, you'll also need a Memorandum of Association (MOA) — a legal document outlining ownership structure, shareholding, and the scope of the business. If you're setting up alone as a sole establishment, this step is simpler; with partners, it needs more careful drafting.</p>\n<img src=\"/images/blog-foreigners-2.jpg\" alt=\"\" loading=\"lazy\" />\n<h2>Step 4: Secure Your Office Space</h2>\n<p>Every UAE company needs a registered address — this could be a flexi-desk in a free zone, a serviced office, or a full commercial space, depending on your license type and budget. Free zones are particularly generous here, often bundling affordable flexi-desk options directly into your setup package.</p>\n<h2>Step 5: Get Your License and Register a Company in Dubai</h2>\n<p>With approvals in hand, your MOA signed, and your office secured, you submit the final application. This is where \"company registration in Dubai\" becomes official — you'll receive your trade license, which is your legal permission to operate.</p>\n<p>Processing times vary, but many free zones now issue licenses within a few working days, while mainland licenses can take a little longer depending on the activity and approvals required from other government bodies (for things like healthcare, education, or financial services).</p>\n<h2>Step 6: Open a Corporate Bank Account</h2>\n<p>This step trips up more foreign entrepreneurs than any other. UAE banks have become increasingly cautious with compliance checks, and a mismatched business plan, unclear source of funds, or incomplete documentation can lead to delays or rejections. Having a clear business plan, proof of address, and your trade license ready — plus, ideally, a local advisor who already has relationships with the banks — makes this considerably smoother.</p>\n<h2>Step 7: Apply for Visas</h2>\n<p>Once your company is registered, you (and your employees, if applicable) can apply for UAE residency visas tied to the business. This typically includes a medical test, Emirates ID application, and visa stamping. Depending on your free zone or mainland package, you may be eligible for anywhere from one to several visas.</p>\n<p>What This Actually Costs</p>\n<p>Costs vary by structure, but as a rough guide, free zone setups often start from around AED 12,000–20,000 annually for a basic license and flexi-desk, while mainland setups tend to start slightly higher once office rent and additional approvals are factored in. The real cost driver isn't the government fee — it's picking the wrong structure and having to redo things later.</p>\n<img src=\"/images/blog-foreigners-3.jpg\" alt=\"\" loading=\"lazy\" />\n<h4>Why Foreigners Choose to Work With a Local Consultant</h4>\n<p>On paper, you can do all of this yourself. In practice, most successful founders don't. UAE regulations shift periodically, free zones have wildly different rules, and one wrong step — the wrong activity code, an incomplete MOA, a bank application missing the right documentation — can cost you weeks.</p>\n<p>This is precisely where <strong>Manifest Business Services</strong> comes in. We handle the entire journey for foreign entrepreneurs — from choosing the right jurisdiction and drafting your paperwork, to opening your bank account and securing your visa — so you're not learning UAE bureaucracy through trial and error.</p>\n<h2>Final Thoughts</h2>\n<p><strong>Starting a business in Dubai</strong> as a foreigner isn't the maze it might look like from the outside. It's a well-oiled process, built to welcome international entrepreneurs. The key is understanding your options before you commit — mainland vs. free zone vs. offshore, the right activity code, the right banking approach — rather than figuring it out after you've already signed.</p>\n<p>If you're ready to <strong>open a company in Dubai</strong> and want someone who's done this hundreds of times to guide you, Manifest Business Services is here to make the process fast, transparent, and refreshingly stress-free.</p>"
  },
  {
    legacyPath: true,
    "slug": "business-setup-in-dubai-guide",
    "title": "Business Setup in Dubai: A Step-by-Step Guide for Entrepreneurs (2026)",
    "date": "2026-07-20",
    "category": "Business Setup",
    "image": "/images/blog-setup.jpg",
    "description": "Planning a business setup in Dubai? Learn the complete step-by-step process, company formation options, licensing, costs, and expert tips to start your business successfully in 2026.",
    "excerpt": "A practical, jargon-free walkthrough of business setup in Dubai—from choosing a structure and activity to licensing, banking, and visas.",
    "readingMinutes": 7,
    "html": "<p><em>\"I want to expand my business to Dubai... but where do I even begin?</em></p>\n<p><em>\"</em>If you've found yourself asking that question, you're definitely not alone.</p>\n<p>In fact, that's exactly how Rohan, a young entrepreneur from Mumbai, started his journey. He ran a successful IT consulting company and had already built a solid client base in India. Then one of his biggest clients shifted operations to the UAE and casually asked, <em>\"Why don't you register your company in Dubai? It'll make things much easier.</em></p>\n<p><em>\"</em>Simple question. Not-so-simple answer.</p>\n<p>Within an hour, Rohan had fifteen browser tabs open. Every website claimed to have the \"fastest\" and \"cheapest\" solution. Some suggested a Free Zone, others insisted on <a href=\"/dubai-mainland/\"><strong>Mainland</strong></a>. Then came licenses, visas, <a href=\"/banking/\">banking</a>, approvals... and suddenly, what seemed like an exciting opportunity felt like solving a puzzle without seeing the picture on the box.</p>\n<p>If that sounds familiar, don't worry. This guide is here to simplify <a href=\"/dubai-mainland/\"><strong>business setup in Dubai</strong></a>—without the jargon, the confusion, or the overwhelming sales pitch.</p>\n<p>Let's start from the beginning.</p>\n<h2>Why Is Everyone Talking About Business Setup in Dubai?</h2>\n<p>Dubai has earned its reputation as one of the world's leading business destinations—and not just because of its skyline or luxury lifestyle.</p>\n<p>Entrepreneurs choose Dubai because it offers something every business owner values: opportunity.</p>\n<p>Its strategic location connects Europe, Asia, and Africa, making it easier to serve international markets. The city has world-class infrastructure, business-friendly regulations, and an ecosystem that welcomes startups as much as multinational companies.</p>\n<p>Whether you're a consultant, trader, digital entrepreneur, manufacturer, or service provider, <strong>setting up a business in Dubai</strong> can open doors to markets that are difficult to access from elsewhere.</p>\n<p>Of course, opportunity comes with decisions. That's where most entrepreneurs get stuck.</p>\n<h2>Step 1: Know Why You're Setting Up a Business</h2>\n<p>This sounds obvious, but it's often skipped.</p>\n<p>Before choosing a license or comparing costs, ask yourself one question:</p>\n<p><strong>Why Dubai?</strong>Are you planning to:</p>\n<p>Expand your existing business?<br>Serve clients in the UAE?<br>Trade internationally?<br>Launch a startup?<br>Relocate your business?</p>\n<p>Your answer influences almost every decision that follows.</p>\n<p>For Rohan, the goal wasn't simply to own a company in Dubai. He wanted to work more closely with Middle Eastern clients while building credibility in the region. Once that objective became clear, choosing the right structure became much easier.</p>\n<h2>Step 2: Choose the Right Business Structure</h2>\n<p>Here's where most entrepreneurs begin to overthink things.</p>\n<p>The internet has a magical way of making simple decisions feel like life-changing dilemmas.</p>\n<p>The truth? It depends on your business model.</p>\n<h4>Mainland Company</h4>\n<p>A <a href=\"/dubai-mainland/\"><strong>Mainland</strong></a> company is suitable if you plan to operate across the UAE and work directly with local customers, businesses, or government entities.</p>\n<p>It offers flexibility and room for growth, especially if you're planning physical operations or long-term expansion.</p>\n<h4>Free Zone Company</h4>\n<p>A Free Zone company is often popular among startups, consultants, digital agencies, and international businesses.</p>\n<p>Many entrepreneurs prefer this option because of streamlined processes, attractive startup packages, and business-friendly environments designed for specific industries.</p>\n<h4>Offshore Company</h4>\n<p>If your goal is international business, asset management, or holding investments rather than operating within the UAE market, an offshore company may be worth considering.</p>\n<p>There's no universally \"best\" option. There's only one option that aligns with your business goals.</p>\n<h2>Step 3: Decide What Your Business Will Actually Do</h2>\n<p>This may sound funny, but \"I'll do a little bit of everything\" isn't a business activity.</p>\n<p>Dubai requires you to select approved business activities before obtaining your license.</p>\n<p>For example:</p>\n<p>Marketing consultancy<br>Software development<br>General trading<br>E-commerce<br>Real estate consultancy<br>Food trading<br>Tourism<br>Healthcare services</p>\n<p>Choosing the correct activity today can save you a lot of paperwork tomorrow.</p>\n<p>Think of it like ordering coffee. Asking for \"something hot\" isn't enough—you still need to specify whether you want an espresso or a cappuccino.</p>\n<img src=\"/images/blog-setup-2.jpg\" alt=\"\" loading=\"lazy\" />\n<h2>Step 4: Select the Right License</h2>\n<p>Once your business activity is finalized, you'll need the appropriate license.</p>\n<p>The most common categories include:</p>\n<p>Commercial License<br>Professional License<br>Industrial License<br>Tourism License</p>\n<p>Each license is designed for different business activities.</p>\n<p>One of the biggest mistakes entrepreneurs make is selecting a license based only on price instead of future business plans. Saving a little today isn't always worth limiting your options tomorrow.</p>\n<h2>Step 5: Register Your Company</h2>\n<p>This is the stage where your idea officially begins to take shape.</p>\n<p>The <strong>Dubai business formation</strong> process generally includes:</p>\n<p>Reserving your company name<br>Submitting required documents<br>Applying for approvals<br>Obtaining your trade license</p>\n<p>While it may sound like a lot, the process is surprisingly efficient when all documentation is in place.</p>\n<p>This is also why many entrepreneurs choose professional <strong>business setup services in Dubai</strong>. Instead of figuring out every requirement independently, experienced consultants help ensure everything is completed correctly the first time.</p>\n<p>After all, paperwork is nobody's favourite hobby.</p>\n<h2>Step 6: Open a Corporate Bank Account</h2>\n<p>A company isn't truly ready to operate until it has a business bank account.</p>\n<p>Opening a corporate account allows you to:</p>\n<p>Receive client payments<br>Pay suppliers<br>Manage salaries<br>Build credibility with customers</p>\n<p>Different banks have different requirements, so preparing documentation in advance can make the process much smoother.</p>\n<h2>Step 7: Apply for Visas</h2>\n<p>This may sound funny, but \"I'll do a little bit of everything\" isn't a business activity.</p>\n<p>Dubai requires you to select approved business activities before obtaining your license.</p>\n<p>For example:</p>\n<p>Marketing consultancy<br>Software development<br>General trading<br>E-commerce<br>Real estate consultancy<br>Food trading<br>Tourism<br>Healthcare services</p>\n<p>Choosing the correct activity today can save you a lot of paperwork tomorrow.</p>\n<p>Think of it like ordering coffee. Asking for \"something hot\" isn't enough—you still need to specify whether you want an espresso or a cappuccino.</p>\n<img src=\"/images/blog-setup-3.jpg\" alt=\"\" loading=\"lazy\" />\n<h4>How Much Does It Cost?</h4>\n<p>This is usually the first question entrepreneurs ask.</p>\n<p>Ironically, it's also the hardest one to answer without understanding your requirements.</p>\n<p>The cost of <strong>company setup Dubai</strong> depends on several factors, including:</p>\n<p>Business activity<br>Jurisdiction<br>License type<br>Number of <a href=\"/services/visa-services-dubai/\"><strong>visas</strong></a> required<br>Office requirements<br>Government fees</p>\n<p>Two companies in the same industry can have very different setup costs simply because their operational needs differ.</p>\n<p>Rather than searching for the \"cheapest package,\" it's often better to focus on the package that supports your business goals.</p>\n<p>Sometimes spending a little more upfront saves significantly more in future restructuring costs.</p>\n<h4>Common Mistakes First-Time Entrepreneurs Make</h4>\n<p>Every entrepreneur wants to save time and money. Ironically, rushing the process often does the opposite.</p>\n<p>Some of the most common mistakes include:</p>\n<p>Choosing the wrong business activity.<br>Selecting a company structure without understanding future expansion plans.<br>Ignoring <a href=\"/services/visa-services-dubai/\"><strong>visa</strong></a> eligibility.<br>Focusing only on initial setup costs.<br>Trying to complete everything without professional guidance.</p>\n<p>There's a saying in business: <em>Cheap decisions often become expensive lessons.</em></p>\n<p><a href=\"/services/company-formation-in-dubai-experts/\">Company formation</a> is one area where careful planning really pays off.</p>\n<h4>Why Many Entrepreneurs Work with Business Setup Consultants</h4>\n<p>Could you complete the process yourself?</p>\n<p>Possibly.</p>\n<p>Should you?</p>\n<p>That depends on how comfortable you are navigating regulations, documentation, approvals, and changing compliance requirements.</p>\n<p>Professional <strong>business setup services in Dubai</strong> don't just complete paperwork. They help entrepreneurs avoid delays, understand their options, and make informed decisions that support long-term growth.</p>\n<p>For someone starting a <strong>new </strong><a href=\"/dubai-mainland/\"><strong>business setup in Dubai</strong></a>, having experienced guidance can remove a lot of unnecessary stress and uncertainty.</p>\n<h4>So... Is Dubai the Right Choice?</h4>\n<p>Let's go back to Rohan.</p>\n<p>Six months after registering his company, he wasn't just working with the client who inspired the move. He had added several new UAE-based businesses to his portfolio, expanded his network, and built stronger credibility in the region.</p>\n<p>Was the process completely effortless?</p>\n<p>No.</p>\n<p>Was it worth it?</p>\n<p>Absolutely.</p>\n<p>Like any important business decision, success wasn't about filling out forms. It was about making the right choices from the very beginning.</p>\n<p>If you're considering a <a href=\"/dubai-mainland/\"><strong>business setup in Dubai</strong></a>, think beyond registration. Think about where you want your business to be three or five years from now.</p>\n<p>The right foundation today can support opportunities you haven't even imagined yet.</p>\n<h2>Final Thoughts</h2>\n<p>Starting a business in Dubai isn't about chasing a trend—it's about positioning your company in one of the world's most dynamic business ecosystems. With the right planning, a clear understanding of your goals, and guidance from experienced professionals, the process can be far simpler than it first appears.</p>\n<p>Every successful company starts with a single decision. If Dubai is part of your growth strategy, take the time to understand your options, ask the right questions, and build a foundation that's designed for long-term success.</p>\n<p>The journey may begin with a Google search, but with the right support, it can lead to something much bigger: a business that's ready to grow beyond borders.</p>"
  }
];

export function findPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function getPost(slug: string) {
  const post = findPost(slug);
  if (!post) throw new Error(`Unknown post: ${slug}`);
  return post;
}

/** Whether a post may be shown at `now`. An unreadable schedule keeps the post hidden rather than leaking it early. */
export function isPostLive(post: { publishAt?: string }, now: number) {
  return !post.publishAt || Date.parse(post.publishAt) <= now;
}

/**
 * Time of a post's latest publish or edit (falls back to its publish date) for "latest first" ordering.
 * A scheduled post counts from the moment it went live, not from when it was written.
 */
export function postActivityTime(post: { date: string; updatedAt?: string; publishAt?: string }) {
  const t = Date.parse(post.updatedAt || post.date) || 0;
  return Math.max(t, Date.parse(post.publishAt || "") || 0);
}

/** Newest or most recently edited posts first. */
export function sortPostsByActivity<T extends { date: string; updatedAt?: string; publishAt?: string }>(list: T[]): T[] {
  return [...list].sort((a, b) => postActivityTime(b) - postActivityTime(a));
}

/**
 * Posts imported from the original site that keep their root-level URL. Each has its own page under
 * src/app/<slug>/, so the CMS "legacyPath" flag only takes effect for these slugs; any other post is
 * served from /blog/<slug>/ even if the flag is ticked, so a new post can never link to a missing page.
 */
const LEGACY_ROUTE_SLUGS = new Set([
  "how-foreigners-can-start-a-business-in-dubai-a-complete-guide-2026",
  "business-setup-in-dubai-guide",
]);

export function hasLegacyRoute(post: { slug: string; legacyPath?: boolean }) {
  return Boolean(post.legacyPath) && LEGACY_ROUTE_SLUGS.has(post.slug);
}

/** Public URL path of a post (with trailing slash). */
export function postPath(post: { slug: string; legacyPath?: boolean }) {
  return hasLegacyRoute(post) ? `/${post.slug}/` : `/blog/${post.slug}/`;
}

/** URL-safe slug: lowercase words joined by hyphens (keeps Arabic and other letters). */
export function slugify(value: string) {
  return value
    .normalize("NFKC")
    .trim()
    .toLowerCase()
    .replace(/['’"]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "");
}
