import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { BlogList } from "@/components/BlogList";
import { postPath, sortPostsByActivity } from "@/content/posts";
import { getCms } from "@/lib/cms/get";

export async function generateMetadata(): Promise<Metadata> {
  const { blogIndex } = (await getCms()).pages;
  return {
    title: { absolute: blogIndex.metaTitle },
    description: blogIndex.metaDescription,
    alternates: { canonical: "/dubai-business-setup-blog/" },
  };
}

export default async function BlogPage() {
  const cms = await getCms();
  const page = cms.pages.blogIndex;

  // Most recently published or edited post first; it also takes the Featured slot.
  const cards = sortPostsByActivity(cms.posts).map((post) => ({
    slug: post.slug,
    href: postPath(post),
    title: post.title,
    date: post.date,
    category: post.category,
    image: post.image,
    excerpt: post.excerpt,
    readingMinutes: post.readingMinutes,
    ar: post.ar && { title: post.ar.title, excerpt: post.ar.excerpt, category: post.ar.category },
  }));

  return (
    <>
      <PageHero
        eyebrow={page.heroEyebrow}
        title={page.heroTitle}
        intro={page.heroIntro}
        image={page.heroImage}
        imageAlt={page.heroImageAlt}
        crumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]}
      />

      <section className="bg-ivory py-16 sm:py-24">
        <BlogList posts={cards} />
      </section>

      <CtaBand title={page.ctaTitle} image={page.ctaImage} />
    </>
  );
}
