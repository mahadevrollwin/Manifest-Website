"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cmsAdminSections } from "@/lib/cms/sections";

export function AdminChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  async function logout() {
    await fetch("/api/cms/logout/", { method: "POST" });
    router.push("/admin/login/");
    router.refresh();
  }

  return (
    <div className="mx-auto flex min-h-svh max-w-[1400px]">
      <aside className="hidden w-72 shrink-0 border-e border-olive-deep/10 bg-olive-night text-ivory md:block">
        <div className="border-b border-ivory/10 px-5 py-5">
          <p className="text-xs tracking-[0.2em] text-champagne uppercase">Manifest</p>
          <h1 className="mt-1 text-lg font-semibold">Content CMS</h1>
        </div>
        <nav className="max-h-[calc(100svh-8rem)] space-y-0.5 overflow-y-auto p-3 text-sm">
          <Link
            href="/admin/"
            className={`block px-3 py-2 ${pathname === "/admin/" || pathname === "/admin" ? "bg-ivory/10 text-champagne" : "hover:bg-ivory/5"}`}
          >
            Dashboard
          </Link>
          {cmsAdminSections.map((s) => {
            const href = `/admin/edit/${s.id}/`;
            const active = pathname.startsWith(href);
            return (
              <Link
                key={s.id}
                href={href}
                className={`block px-3 py-2 ${active ? "bg-ivory/10 text-champagne" : "hover:bg-ivory/5"}`}
              >
                {s.label}
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-ivory/10 p-4">
          <button type="button" onClick={logout} className="text-sm text-ivory/70 underline hover:text-champagne">
            Sign out
          </button>
        </div>
      </aside>
      <div className="min-w-0 flex-1">
        <header className="flex items-center justify-between gap-3 border-b border-olive-deep/10 bg-white/70 px-4 py-3 md:hidden">
          <span className="font-semibold">Manifest CMS</span>
          <button type="button" onClick={logout} className="text-sm underline">
            Sign out
          </button>
        </header>
        <div className="max-h-[100svh] overflow-y-auto p-4 sm:p-8">{children}</div>
      </div>
    </div>
  );
}
