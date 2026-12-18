"use client";

import { usePathname } from "next/navigation";

export default function SiteNavigation() {
  const pathname = usePathname();

  return (
    <nav className="site-nav" aria-label="Main navigation">
      <a href="/" aria-current={pathname === "/" ? "page" : undefined}>Home</a>
      <a href="/topics" aria-current={pathname === "/topics" ? "page" : undefined}>Topics</a>
      <a href="/exercises" aria-current={pathname === "/exercises" ? "page" : undefined}>Exercises</a>
      <a href="/system-design" aria-current={pathname === "/system-design" ? "page" : undefined}>System Design</a>
    </nav>
  );
}
