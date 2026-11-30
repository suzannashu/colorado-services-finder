"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { Icon } from "./ui";

type NavLink = { href: string; label: string; key: string };

export function MobileNavMenu({
  links,
  active,
  showQuickApply,
}: {
  links: readonly NavLink[];
  active?: string;
  showQuickApply: boolean;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;

    function onPointerDown(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    function onResize() {
      if (window.matchMedia("(min-width: 960px)").matches) setOpen(false);
    }

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <div ref={ref} className="min-[960px]:hidden">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close menu" : "Open menu"}
        className="flex size-10 items-center justify-center rounded-[4px] hover:bg-[#f3f6fa]"
      >
        <Icon name={open ? "icon-close.svg" : "icon-menu.svg"} size={24} />
      </button>

      <nav
        id={panelId}
        aria-label="Main"
        hidden={!open}
        className="absolute inset-x-0 top-full z-50 border-t border-b border-[#e0e0e0] bg-white shadow-md"
      >
        <ul className="mx-auto flex w-full max-w-[1440px] flex-col px-6 py-2">
          {links.map((link) => (
            <li key={link.href}>
              {active === link.key ? (
                <span
                  aria-current="page"
                  className="my-1 block rounded-2xl bg-[rgba(54,58,97,0.12)] px-3 py-3 text-base text-[#1d1d1d]"
                >
                  {link.label}
                </span>
              ) : (
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="my-1 block rounded-2xl px-3 py-3 text-base text-[#1d1d1d] hover:bg-[#f3f6fa]"
                >
                  {link.label}
                </Link>
              )}
            </li>
          ))}
          {showQuickApply ? (
            <li className="py-2 sm:hidden">
              <Link
                href="/apply"
                onClick={() => setOpen(false)}
                className="block rounded-[6px] bg-[#363a61] px-4 py-3 text-center text-sm text-white hover:bg-[#2b2e4e]"
              >
                Apply now
              </Link>
            </li>
          ) : null}
        </ul>
      </nav>
    </div>
  );
}
