"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { SiteHeader } from "@/components/site-header";

export function SiteFrame({ children, footer }: Readonly<{ children: ReactNode; footer: ReactNode }>) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");
  return <>
    {!isAdmin && <><a className="skip-link" href="#main">Skip to content</a><SiteHeader /></>}
    {children}
    {!isAdmin && footer}
  </>;
}
