"use client";

import Link from "next/link";
import Image from "next/image";

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link href="/" className="navbar-logo" aria-label="UrbanGaon Home">
        <Image
          src="/urbangaon-exact-logo.png"
          alt="UrbanGaon — a perfect balance"
          width={180}
          height={45}
          priority
          style={{ width: "auto", height: "40px", objectFit: "contain" }}
        />
      </Link>

      <div className="navbar-right">
        <button
          className="navbar-search-btn"
          aria-label="Search"
          id="navbar-search-btn"
        >
          <SearchIcon />
        </button>
        <a
          href="https://urbangaon.com/contact/"
          className="navbar-quote-btn"
          id="get-free-quote-btn"
        >
          Get Free Quote
        </a>
      </div>
    </nav>
  );
}
