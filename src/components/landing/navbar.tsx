"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

const navLinks = ["Platform", "Use Cases", "Learn", "Pricing"];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#111111]">
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              className="text-white"
            >
              <path
                d="M4 3L13 8L4 13V3Z"
                fill="currentColor"
              />
            </svg>
          </div>
          <span className="text-lg font-bold text-[#111111]">ClipFlow</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="text-sm font-medium text-[#6B7280] transition-colors hover:text-[#111111]"
            >
              {link}
            </a>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-3 md:flex">
          <Button
            variant="outline"
            className="rounded-full border-[#111111] text-[#111111] hover:bg-[#111111] hover:text-white"
          >
            Request Demo
          </Button>
          <Button className="rounded-full bg-[#111111] text-white hover:bg-[#111111]/90">
            Start Free Trial
          </Button>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <X className="h-6 w-6 text-[#111111]" />
          ) : (
            <Menu className="h-6 w-6 text-[#111111]" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-gray-100 bg-white px-4 pb-6 pt-4 md:hidden">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link}
                href="#"
                className="text-sm font-medium text-[#6B7280] transition-colors hover:text-[#111111]"
              >
                {link}
              </a>
            ))}
          </nav>
          <div className="mt-6 flex flex-col gap-3">
            <Button
              variant="outline"
              className="w-full rounded-full border-[#111111] text-[#111111]"
            >
              Request Demo
            </Button>
            <Button className="w-full rounded-full bg-[#111111] text-white">
              Start Free Trial
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
