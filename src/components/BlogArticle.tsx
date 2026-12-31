import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogArticleView } from "./BlogArticleView";
import { postPath, type Post } from "@/content/posts";
import { getCms } from "@/lib/cms/get";
import { sanitizePostHtml } from "@/lib/sanitize-post-html";

export async function blogMetadata(slug: string): Promise<Metadata> {
  const cms = await getCms();
  const post = cms.posts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: { absolute: post.title },
    description: post.description,
    alternates: { canonical: postPath(post) },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      images: [{ url: post.image }],
    },
  };
}

export async function BlogArticle({ slug }: { slug: string }) {
  const cms = await getCms();
  const post = cms.posts.find((p) => p.slug === slug);
  if (!post) notFound();

  // Related posts only show as links, so their (possibly very long) bodies stay off the page.
  const related = cms.posts.filter((p) => p.slug !== slug).map((p) => ({ ...p, html: "", ar: p.ar && { ...p.ar, html: "" } })) as Post[];
  // The body is CMS-authored HTML: clean it against an allowlist before it reaches the page.
  const articlePost = {
    ...post,
    html: await sanitizePostHtml(post.html),
    ar: post.ar && { ...post.ar, html: await sanitizePostHtml(post.ar.html ?? "") },
  } as Post;
  const site = cms.site;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: articlePost.title,
    description: articlePost.description,
    datePublished: articlePost.date,
    image: /^https?:/.test(articlePost.image) ? articlePost.image : `${site.url}${articlePost.image}`,
    mainEntityOfPage: `${site.url}${postPath(articlePost)}`,
    author: { "@type": "Organization", name: site.name },
    publisher: { "@type": "Organization", name: site.name },
  };

  return (
    <>
      <BlogArticleView post={articlePost} related={related} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
    </>
  );
}
