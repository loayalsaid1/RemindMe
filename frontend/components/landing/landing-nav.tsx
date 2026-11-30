"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const links = [
  { href: "#home", label: "Home" },
  { href: "#worth-it", label: "Worth It?" },
  { href: "#features", label: "Features" },
  { href: "#why-building-it", label: "Why building it" },
  { href: "#try-now", label: "Try Now" },
  {
    href: "https://github.com/loayalsaid1/RemindMe",
    label: "Github",
    external: true,
  },
];

export function LandingNav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-night-950/70 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="#home" aria-label="RemindMe home">
          <Image
            src="/landing/ai_logo_1726750030_OUVFAb.png"
            alt="RemindMe"
            width={650}
            height={183}
            className="h-8 w-auto"
            priority
          />
        </Link>

        <ul className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                {...("external" in link && link.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="text-sm font-medium text-fog transition-colors hover:text-mist"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <Button asChild size="sm" className="hidden rounded-full px-5 sm:inline-flex">
            <Link href="/register">Try RemindMe</Link>
          </Button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-fog hover:bg-white/5 hover:text-mist lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-white/5 bg-night-950/95 px-4 pb-4 pt-2 backdrop-blur-xl lg:hidden">
          <ul className="flex flex-col">
            {links.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  {...("external" in link && link.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="block rounded-md px-3 py-2.5 text-sm font-medium text-fog hover:bg-white/5 hover:text-mist"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="mt-2">
              <Button asChild className="w-full rounded-full">
                <Link href="/register" onClick={() => setOpen(false)}>
                  Try RemindMe
                </Link>
              </Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
