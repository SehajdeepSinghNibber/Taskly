"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Brand } from "@/components/landing/brand";
import { ThemeToggle } from "@/components/theme-toggle";

export function LandingNav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Brand />
        <nav className="landing-links" aria-label="Main navigation">
          <a href="#why-taskly">Why Taskly</a>
          <a href="#how-it-works">How it works</a>
        </nav>
        <div className="header-actions">
          <ThemeToggle />
          <a href="/login/" className="nav-login">
            Log in
          </a>
          <a href="/signup/" className="button button-dark button-small">
            Get started <ArrowUpRight size={15} />
          </a>
        </div>
        <button
          className="mobile-menu-button"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
      {open && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          <Link href="/#why-taskly" onClick={() => setOpen(false)}>
            Why Taskly
          </Link>
          <Link href="/#how-it-works" onClick={() => setOpen(false)}>
            How it works
          </Link>
          <a href="/login/">Log in</a>
          <a href="/signup/" className="button button-dark">
            Get started <ArrowUpRight size={15} />
          </a>
        </nav>
      )}
    </header>
  );
}
