"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, Navigation, X } from "lucide-react";
import { directionsUrl } from "@/data/business";
import { navigation } from "@/data/navigation";
import Button from "./Button";
import Logo from "./Logo";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    // Close if the window grows past the point where the menu button is shown.
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onDesktop = () => setOpen(false);

    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onDesktop);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open]);

  const current = (href) => (pathname === href ? "page" : undefined);

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-white">
      <div className="container-page flex h-18 items-center justify-between gap-6">
        <Link href="/" aria-label="Madaan Book Store, home" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-5 xl:gap-7">
            {navigation.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={current(href)}
                  className="block whitespace-nowrap border-b-[3px] border-transparent py-2 text-base font-medium text-ink transition-colors hover:border-rule aria-[current=page]:border-sun"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden xl:block">
          <Button
            href={directionsUrl}
            icon={Navigation}
            className="whitespace-nowrap"
          >
            Get Directions
          </Button>
        </div>

        <button
          ref={toggleRef}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
          className="-mr-2 inline-flex size-12 items-center justify-center rounded-lg text-ink hover:bg-mist lg:hidden"
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          {open ? (
            <X className="size-7" aria-hidden="true" />
          ) : (
            <Menu className="size-7" aria-hidden="true" />
          )}
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!open}
        className="panel-in absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-b border-rule bg-white shadow-xl shadow-ink/10 lg:hidden"
      >
        <ul className="container-page py-2">
          {navigation.map(({ href, label }) => (
            <li key={href} className="border-b border-rule last:border-0">
              <Link
                href={href}
                aria-current={current(href)}
                onClick={() => setOpen(false)}
                className="flex min-h-13 items-center gap-3 text-lg font-medium text-ink aria-[current=page]:font-bold"
              >
                {label}
                {current(href) && (
                  <span className="h-1 w-6 rounded-full bg-sun" aria-hidden="true" />
                )}
              </Link>
            </li>
          ))}
        </ul>
        <div className="container-page pb-6">
          <Button href={directionsUrl} icon={Navigation} className="w-full">
            Get Directions
          </Button>
        </div>
      </nav>
    </header>
  );
}
