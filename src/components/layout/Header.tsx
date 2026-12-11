"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useLenis } from "lenis/react";
import { useEffect, useState } from "react";
import { headerNav } from "@/data/navigation";
import { SITE } from "@/data/site";
import { Button } from "@/components/ui/Button";

export function Header() {
  const [open, setOpen] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    if (open) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [open, lenis]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const mobileNavTop = "top-[76px]";
  const mobileNavPanel = `${mobileNavTop} max-h-[calc(100dvh-76px)]`;

  return (
    <header className="sticky top-0 z-[100] border-b border-border/80 bg-surface/90 shadow-[0_8px_30px_rgba(26,26,34,0.04)] backdrop-blur-lg transition-[box-shadow,background-color,border-color] duration-300 ease-[var(--ease-out-soft)]">
      <div className="relative z-[101] mx-auto flex h-[76px] w-full max-w-[var(--container-width)] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label={SITE.name}
          className="flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <Image
            src="/images/irivine-logo.webp"
            alt={`${SITE.name} logo`}
            width={280}
            height={160}
            className="h-16 w-auto"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-5 xl:flex" aria-label="Primary">
          {headerNav.map((item, index) => (
            <Link
              key={index}
              href={item.href}
              className="relative whitespace-nowrap text-[13px] font-medium text-text/80 after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:rounded-full after:bg-primary after:transition-[width] after:duration-300 after:ease-[var(--ease-out-expo)] hover:text-primary hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary xl:text-sm"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden xl:block">
          <Button href="/#apply" className="whitespace-nowrap px-4 xl:px-5">
            Get Your Card
          </Button>
        </div>
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-button)] border border-border text-text transition-[background-color,border-color,transform] duration-300 ease-[var(--ease-out-soft)] hover:border-primary/30 hover:bg-background active:scale-95 xl:hidden"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
      </div>

      {open ? (
        <>
          <button
            type="button"
            className={`fixed bottom-0 left-0 right-0 ${mobileNavTop} z-[99] bg-text/20 xl:hidden`}
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          />
          <div
            id="mobile-navigation"
            data-lenis-prevent
            className={`fixed left-0 right-0 ${mobileNavPanel} z-[100] overflow-y-auto border-t border-border bg-surface/98 shadow-[var(--shadow-card)] backdrop-blur-lg transition-transform duration-300 ease-[var(--ease-out-expo)] xl:hidden`}
          >
            <nav className="mx-auto flex w-full max-w-[var(--container-width)] flex-col gap-1 px-4 py-4 sm:px-6 lg:px-8" aria-label="Mobile">
              {headerNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-xl px-3 py-3 text-base font-medium text-text transition-colors duration-200 hover:bg-background hover:text-primary"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <Button href="/#apply" className="mt-3 w-full" onClick={() => setOpen(false)}>
                Get Your Medical Marijuana Card
              </Button>
            </nav>
          </div>
        </>
      ) : null}
    </header>
  );
}
