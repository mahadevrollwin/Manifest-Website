import type { Metadata } from "next";
import { isCmsAuthenticated } from "@/lib/cms/auth";
import { AdminChrome } from "@/components/cms/AdminChrome";

export const metadata: Metadata = {
  title: "Manifest CMS",
  robots: { index: false, follow: false },
};

/** Admin reads the session cookie; allow a blocking route instead of a prerender shell. */
export const instant = false;

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const authed = await isCmsAuthenticated();
  return (
    <div className="min-h-svh bg-[#f3f1ea] text-olive-deep">
      {authed ? <AdminChrome>{children}</AdminChrome> : children}
    </div>
  );
}
