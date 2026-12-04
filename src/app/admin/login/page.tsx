"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/cms/login/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Login failed");
      router.replace("/admin/");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto flex min-h-svh max-w-md flex-col justify-center px-6">
      <p className="text-xs tracking-[0.2em] text-olive-deep/60 uppercase">Manifest CMS</p>
      <h1 className="mt-2 text-3xl text-olive-deep">Sign in</h1>
      <p className="mt-2 text-sm text-ink-soft">
        Use the <code>CMS_PASSWORD</code> set in your environment. Publishes update the live site without a redeploy.
      </p>
      <form onSubmit={onSubmit} className="mt-8 space-y-4">
        <label className="block text-sm">
          <span className="mb-1 block font-medium">Password</span>
          <input
            type="password"
            autoComplete="current-password"
            className="w-full border border-olive-deep/20 bg-white px-3 py-2.5"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>
        {error && (
          <p role="alert" className="border-s-2 border-champagne ps-3 text-sm">
            {error}
          </p>
        )}
        <button type="submit" disabled={busy} className="bg-olive-deep px-5 py-2.5 text-sm font-semibold text-ivory disabled:opacity-60">
          {busy ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </div>
  );
}
