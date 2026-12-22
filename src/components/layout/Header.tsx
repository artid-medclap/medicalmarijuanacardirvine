"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";
import { useLenis } from "lenis/react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { headerNav } from "@/data/navigation";
import { SITE } from "@/data/site";
import { Button } from "@/components/ui/Button";
import "./Header.css";

export function Header() {
  const [open, setOpen] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    if (!open) {
      lenis?.start();
      return;
    }

    const scrollPosition = window.scrollY;
    lenis?.stop();
    const restoreScroll = () => {
      window.scrollTo(0, scrollPosition);
    };
    const frame = window.requestAnimationFrame(restoreScroll);
    const delayedRestore = window.setTimeout(restoreScroll, 100);
    const finalRestore = window.setTimeout(restoreScroll, 400);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(delayedRestore);
      window.clearTimeout(finalRestore);
    };
  }, [open, lenis]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    function onPopState() {
      setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    window.addEventListener("popstate", onPopState);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("popstate", onPopState);
    };
  }, []);

  useEffect(() => {
    function onResize() {
      if (window.matchMedia("(min-width: 1024px)").matches) {
        setOpen(false);
      }
    }
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const mobileMenu =
    open && typeof document !== "undefined" ? (
      <>
        <button
          type="button"
          className="site-header__overlay lg:hidden"
          aria-label="Close menu"
          onClick={() => setOpen(false)}
        />
        <div
          id="mobile-navigation"
          data-lenis-prevent
          className="site-header__drawer lg:hidden"
        >
          <nav className="site-header__drawer-nav" aria-label="Mobile">
            {headerNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="site-header__drawer-link"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Button
              href="/#apply"
              className="mt-3 w-full gap-1.5 rounded-full"
              onClick={() => setOpen(false)}
            >
              Book Your Appointment
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Button>
          </nav>
        </div>
      </>
    ) : null;

  return (
    <header className={`site-header${open ? " is-menu-open" : ""}`}>
      <div className="site-header__inner">
        <Link href="/" aria-label={SITE.name} className="site-header__brand">
          <Image
            src="/images/Link - Medical Marijuana Card in Irvine.png"
            alt="Medical Marijuana Card Irvine"
            width={173}
            height={66}
            className="h-7 w-auto shrink-0 object-contain sm:h-8 lg:h-8"
            priority
          />
        </Link>

        <nav className="site-header__nav-desktop" aria-label="Primary">
          {headerNav.map((item) => (
            <Link key={item.href} href={item.href} className="site-header__nav-link">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="site-header__cta-desktop">
          <Button
            href="/#apply"
            className="gap-1.5 rounded-full px-5 py-3 text-sm font-semibold"
          >
            Book Your Appointment
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Button>
        </div>

        <button
          type="button"
          className="site-header__menu-button"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? (
            <X className="h-5 w-5 shrink-0" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5 shrink-0" aria-hidden="true" />
          )}
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
      </div>
      {mobileMenu ? createPortal(mobileMenu, document.body) : null}

    </header>
  );
}