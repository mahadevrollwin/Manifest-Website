import type { Metadata } from "next";
import { BlogArticle, blogMetadata } from "@/components/BlogArticle";

const slug = "business-setup-in-dubai-guide";

export async function generateMetadata(): Promise<Metadata> {
  return blogMetadata(slug);
}

export default function Page() {
  return <BlogArticle slug={slug} />;
}
