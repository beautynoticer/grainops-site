"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/method", label: "Method" },
  { href: "/cases", label: "Case Studies" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/deck", label: "Pitch Deck" },
  { href: "/start", label: "Start" },
];

export default function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md border-b"
      style={{ background: "rgba(255,255,255,0.9)", borderColor: "rgba(148,163,184,0.2)" }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14">
        <Link href="/" className="font-serif font-bold text-lg" style={{ color: "#1E293B" }}>
          Casey W.
        </Link>
        <div className="flex gap-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.href ||
              (link.href !== "/" && pathname.startsWith(link.href));
            return (
              <Link key={link.href} href={link.href}
                className="px-3 py-1.5 rounded-md text-sm transition-all"
                style={{
                  background: isActive ? "rgba(74,4,4,0.08)" : "transparent",
                  color: isActive ? "#4A0404" : "#475569",
                  fontWeight: isActive ? 600 : 400,
                }}>
                {link.label}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
