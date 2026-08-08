"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/deck", label: "Deck" },
  { href: "/reps", label: "My reps" },
  { href: "/profile", label: "Profile" },
  { href: "/projects", label: "Projects" },
];

/** Hidden on the pitch and onboarding screens so those stay full-bleed. */
const HIDDEN_ON = ["/", "/onboarding", "/translate"];

export function SiteNav() {
  const pathname = usePathname();
  if (HIDDEN_ON.includes(pathname)) return null;

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper/85 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-4 sm:px-6">
        <Link href="/" className="mr-auto flex items-center gap-2">
          <span className="grid size-8 place-items-center rounded-lg bg-ink text-paper font-display text-lg">
            F
          </span>
          <span className="font-display text-xl">Forge</span>
        </Link>

        <div className="no-scrollbar -mx-1 flex items-center gap-1 overflow-x-auto px-1">
          {LINKS.map((link) => {
            const active =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-semibold transition-colors",
                  active
                    ? "bg-ink text-paper"
                    : "text-ink-2 hover:bg-paper-2 hover:text-ink",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
