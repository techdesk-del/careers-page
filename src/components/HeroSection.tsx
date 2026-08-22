"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import UrbanGaonLogo from "@/components/UrbanGaonLogo";

function UGLogo({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="20" cy="20" r="20" fill="#2196F3" />
      <path d="M20 10L9 20H13V30H18V23H22V30H27V20H31L20 10Z" fill="white" />
    </svg>
  );
}

function SearchIcon({ color = "white" }: { color?: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

export default function HeroSection() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input when search opens
  useEffect(() => {
    if (searchOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [searchOpen]);

  // Close on Escape key
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setSearchQuery("");
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.open(`https://urbangaon.com/?s=${encodeURIComponent(searchQuery)}`, "_blank");
    }
  };

  return (
    <section className="hero-section" aria-label="Careers hero banner">
      {/* Background image */}
      <Image
        src="/careers-hero.jpg"
        alt="UrbanGaon office — careers"
        fill
        priority
        sizes="100vw"
        className="hero-img"
        style={{ objectFit: "cover", objectPosition: "center center" }}
      />

      {/* Gradient overlay */}
      <div className="hero-overlay" />

      {/* ── NAVBAR inside hero ── */}
      <nav className="hero-navbar" aria-label="Main navigation">
        <Link href="/" className="hero-nav-logo" aria-label="UrbanGaon Home">
          <Image
            src="/urbangaon-header-white.png"
            alt="UrbanGaon — a perfect balance"
            width={180}
            height={45}
            priority
            style={{ width: "auto", height: "42px", objectFit: "contain" }}
          />
        </Link>

        <div className="hero-nav-right">
          {/* Search bar — expands inline when open */}
          {searchOpen ? (
            <form
              className="hero-search-bar"
              onSubmit={handleSearchSubmit}
              role="search"
              aria-label="Site search"
            >
              <input
                ref={inputRef}
                type="search"
                id="hero-search-input"
                className="hero-search-input"
                placeholder="Search UrbanGaon..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search query"
              />
              <button
                type="submit"
                className="hero-search-submit"
                aria-label="Submit search"
              >
                <SearchIcon />
              </button>
              <button
                type="button"
                className="hero-search-close"
                onClick={() => { setSearchOpen(false); setSearchQuery(""); }}
                aria-label="Close search"
              >
                <CloseIcon />
              </button>
            </form>
          ) : (
            <button
              className="hero-nav-search"
              aria-label="Open search"
              id="navbar-search-btn"
              onClick={() => setSearchOpen(true)}
            >
              <SearchIcon />
            </button>
          )}

          <a
            href="https://urbangaon.com/contact/"
            className="hero-nav-quote-btn"
            id="get-free-quote-btn"
          >
            Get Free Quote
          </a>
        </div>
      </nav>

      {/* ── Hero text ── */}
      <div className="hero-content">
        <h1 className="hero-title">Careers</h1>
        <p className="hero-subtitle">
          The Big Move, You&apos;ve Run, Now Leap. Join Now!
        </p>
      </div>
    </section>
  );
}
