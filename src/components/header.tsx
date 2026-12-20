"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { site } from "@/content/site";
import { useActiveSection } from "@/hooks/use-active-section";
import { CvButton } from "./links";
import { ThemeToggle } from "./theme-toggle";

const sectionIds = site.nav.map(({ id }) => id);

export function Header() {
  const pathname = usePathname();
  const section = useActiveSection(sectionIds, pathname === "/");
  const active = pathname.startsWith("/projects/") ? "projects" : section;

  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;
    firstLinkRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    // Close when focus or a tap moves outside the header.
    const onOutside = (event: Event) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const wide = window.matchMedia("(min-width: 48rem)");
    const onWide = () => setOpen(false);

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("focusin", onOutside);
    document.addEventListener("pointerdown", onOutside);
    wide.addEventListener("change", onWide);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("focusin", onOutside);
      document.removeEventListener("pointerdown", onOutside);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <header ref={headerRef} className="sticky top-0 z-40 border-b border-line bg-bg">
      <div className="shell flex h-16 items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center text-lg font-bold tracking-tight whitespace-nowrap"
        >
          {site.name}
        </Link>

        <div className="flex items-center gap-1">
          <nav aria-label="Main" className="mr-2 hidden md:block">
            <ul className="flex">
              {site.nav.map(({ id, label }) => (
                <li key={id}>
                  <Link
                    href={`/#${id}`}
                    aria-current={active === id ? "true" : undefined}
                    className="relative inline-flex min-h-11 items-center px-3.5 font-medium text-muted transition-colors hover:text-accent aria-[current]:text-accent aria-[current]:after:absolute aria-[current]:after:inset-x-3.5 aria-[current]:after:bottom-1.5 aria-[current]:after:h-0.5 aria-[current]:after:bg-accent"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle />
          <CvButton label="CV" className="ml-1 px-4" />
          <button
            ref={buttonRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
            className="-mr-2.5 grid size-11 place-items-center rounded-lg md:hidden"
          >
            {open ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-line bg-bg md:hidden"
      >
        <ul className="shell divide-y divide-line py-2">
          {site.nav.map(({ id, label }, index) => (
            <li key={id}>
              <Link
                ref={index === 0 ? firstLinkRef : undefined}
                href={`/#${id}`}
                onClick={() => setOpen(false)}
                aria-current={active === id ? "true" : undefined}
                className="flex min-h-14 items-center text-lg font-medium aria-[current]:text-accent"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
