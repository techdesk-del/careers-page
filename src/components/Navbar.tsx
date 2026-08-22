"use client";

import Link from "next/link";

// Exact UrbanGaon logo from screenshots: blue circle + white house icon
function UGLogo({ size = 36 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="18" cy="18" r="18" fill="#2196F3" />
      {/* House icon */}
      <path
        d="M18 9L8 18H11V27H16V21H20V27H25V18H28L18 9Z"
        fill="white"
      />
    </svg>
  );
}

// Search icon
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
        <UGLogo size={38} />
        <div className="navbar-logo-text">
          <span className="brand-name">UrbanGaon<sup className="brand-reg">®</sup></span>
          <span className="brand-sub">a perfect balance</span>
        </div>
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
