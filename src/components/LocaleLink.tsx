"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { useLang } from "./useLang";

type LocaleLinkProps = ComponentProps<typeof Link>;

/** Next.js Link that keeps the current `/ar` (or English) locale prefix. */
export function LocaleLink({ href, ...rest }: LocaleLinkProps) {
  const { localePath } = useLang();
  const localized = typeof href === "string" ? localePath(href) : href;
  return <Link href={localized} {...rest} />;
}
