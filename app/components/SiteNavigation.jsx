"use client";

import { usePathname } from "next/navigation";

export default function SiteNavigation() {
  const pathname = usePathname();
  const inPractice = pathname.startsWith("/topics/") || pathname === "/exercises";
  const practiceCurrent = pathname === "/topics" ? "page" : inPractice ? "location" : undefined;
  const designCurrent = pathname === "/system-design" ? "page" : pathname.startsWith("/system-design/") ? "location" : undefined;

  return (
    <nav className="site-nav" aria-label="Main navigation">
      <a href="/" aria-current={pathname === "/" ? "page" : undefined}>Home</a>
      <a href="/topics" aria-current={practiceCurrent}>Practice</a>
      <a href="/big-o" aria-current={pathname === "/big-o" ? "page" : undefined}>Big O</a>
      <a href="/system-design" aria-current={designCurrent}>System Design</a>
      <a href="/playground" aria-current={pathname === "/playground" ? "page" : undefined}>Playground</a>
    </nav>
  );
}
