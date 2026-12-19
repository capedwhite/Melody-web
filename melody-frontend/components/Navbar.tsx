"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "How it works", href: "#features" },
  { label: "Discovery", href: "#discovery" },
  { label: "Artists", href: "#artists" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#fbf7f0]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-10">
        {/* Brand mark */}
        <Link
          href="/dashboard"
          className="group inline-flex items-center gap-2 focus:outline-none"
        >
          <span className="flex h-5 items-end gap-[2.5px]" aria-hidden>
            <span className="h-2 w-[2.5px] rounded-full bg-[#f5b400] transition-transform duration-300 group-hover:scale-y-125" />
            <span className="h-3.5 w-[2.5px] rounded-full bg-[#f5b400] transition-transform duration-300 group-hover:scale-y-90" />
            <span className="h-5 w-[2.5px] rounded-full bg-[#f5b400] transition-transform duration-300 group-hover:scale-y-110" />
            <span className="h-3 w-[2.5px] rounded-full bg-[#f5b400] transition-transform duration-300 group-hover:scale-y-125" />
          </span>
          <span className="text-[1.25rem] font-bold tracking-tight text-[#1c1c1c]">
            Melody
            <span className="ml-0.5 text-[#f5b400]">°</span>
          </span>
        </Link>

        {/* Center floating pill nav (matching Image 1) */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 rounded-full border border-[#e6e0d4]/80 bg-white/90 px-2.5 py-1.5 shadow-[0_2px_18px_rgba(28,28,28,0.04)] md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative rounded-full px-4 py-1.5 text-[13px] font-medium text-[#6f6a62] transition-colors hover:text-[#1c1c1c] after:absolute after:bottom-0.5 after:left-4 after:right-4 after:h-[1.5px] after:origin-center after:scale-x-0 after:rounded-full after:bg-[#f5b400] after:transition-transform hover:after:scale-x-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right CTA button in Melody yellow */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/login"
            className="text-[13px] font-medium text-[#6f6a62] transition-colors hover:text-[#1c1c1c]"
          >
            Log in
          </Link>
          <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }}>
            <Link
              href="/signup"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#f5b400] px-5 py-2.5 text-[13px] font-semibold text-[#1c1c1c] shadow-[0_6px_20px_rgba(245,180,0,0.28)] transition-colors hover:bg-[#e5a600]"
            >
              Get the app
              <ArrowUpRight className="size-3.5 stroke-[2.25]" />
            </Link>
          </motion.div>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex size-10 items-center justify-center rounded-full border border-[#e6e0d4] bg-white text-[#1c1c1c] md:hidden"
        >
          {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-b border-[#e6e0d4] bg-[#fbf7f0] md:hidden"
          >
            <div className="flex flex-col gap-2 px-6 pb-5 pt-2">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2 text-sm font-medium text-[#1c1c1c] hover:bg-[#f4ecda]/70"
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-2 flex items-center gap-3 pt-2">
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 rounded-full border border-[#e6e0d4] bg-white py-2.5 text-center text-sm font-medium text-[#1c1c1c]"
                >
                  Log in
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 rounded-full bg-[#f5b400] py-2.5 text-center text-sm font-semibold text-[#1c1c1c]"
                >
                  Get the app
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
