"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "HOME" },
  { href: "/about", label: "ABOUT" },
  { href: "/menu/coffee", match: "/menu", label: "MENU" },
  { href: "/plans", label: "PLANS" },
  { href: "/contact", label: "CONTACT" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="absolute inset-x-0 top-0 z-50 bg-linear-to-b from-black/60 to-transparent pt-2 pb-6">
      <nav aria-label="Principal" className="flex justify-center gap-1 text-xs text-white sm:gap-4 sm:text-base">
        {links.map(({ href, match = href, label }) => {
          const active = match === "/" ? pathname === "/" : pathname.startsWith(match);

          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className="px-2 py-2 underline-offset-8 transition-colors hover:text-gold aria-[current=page]:underline aria-[current=page]:decoration-gold aria-[current=page]:decoration-2"
            >
              {label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
