"use client";

import Link from "next/link";
import Image from "next/image";

// Same logo as Navbar
function UGLogo({ size = 52 }: { size?: number }) {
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
      <path d="M18 9L8 18H11V27H16V21H20V27H25V18H28L18 9Z" fill="white" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.68 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.59 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.1a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}

function LocationIcon() {
  return (
    <svg width="12" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

// Social Icons
function FacebookIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export default function Footer() {
  return (
    <>
      <footer className="footer" aria-label="Site footer">
        <div className="footer-inner">
          {/* Brand column */}
          <div className="footer-brand">
            <Link href="/" className="footer-logo-wrap" aria-label="UrbanGaon Home">
              <Image
                src="/urbangaon-exact-logo.png"
                alt="UrbanGaon — a perfect balance"
                width={200}
                height={50}
                style={{ width: "auto", height: "46px", objectFit: "contain" }}
              />
            </Link>

            <div className="footer-contact-info">
              <p className="footer-contact-row">
                <PhoneIcon />
                <span>0141-6763064</span>
              </p>
              <p className="footer-contact-row">
                <EmailIcon />
                <a href="mailto:info@urbangaon.com" id="footer-email-link">
                  info@urbangaon.com
                </a>
              </p>
              <p className="footer-contact-row footer-address-row">
                <LocationIcon />
                <span>
                  2nd Floor, 74A, Sawai Pratap Singh Road,
                  Near LM House, Opp. Loharu House,
                  Gaurav Nagar, Civil Lines, Jaipur, PIN
                  302006, Rajasthan, India
                </span>
              </p>
            </div>
          </div>

          {/* Services column */}
          <div className="footer-col">
            <h3 className="footer-col-title">Services</h3>
            <ul className="footer-links">
              {[
                "Strategic Advisory Services",
                "Real Estate Research",
                "Land Acquisition",
                "Product Planning",
                "Marketing & Sales Strategy",
                "Hyper Growth Strategies",
                "Customer Delight Services",
              ].map((label) => (
                <li key={label}>
                  <a href="/">{label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Others column */}
          <div className="footer-col">
            <h3 className="footer-col-title">Others</h3>
            <ul className="footer-links">
              <li><a href="/">About Us</a></li>
              <li><a href="/careers">Careers</a></li>
              <li><a href="/">Contact Us</a></li>
            </ul>
          </div>

          {/* Connect column */}
          <div className="footer-col">
            <h3 className="footer-col-title">Connect</h3>
            <div className="footer-social-icons">
              <a href="https://www.facebook.com/urbangaon" className="social-icon-btn" id="footer-facebook" aria-label="Facebook" target="_blank" rel="noopener noreferrer"><FacebookIcon /></a>
              <a href="https://twitter.com/urbangaon" className="social-icon-btn" id="footer-twitter" aria-label="Twitter" target="_blank" rel="noopener noreferrer"><TwitterIcon /></a>
              <a href="https://www.instagram.com/urbangaon" className="social-icon-btn" id="footer-instagram" aria-label="Instagram" target="_blank" rel="noopener noreferrer"><InstagramIcon /></a>
              <a href="https://www.linkedin.com/company/urbangaon" className="social-icon-btn" id="footer-linkedin" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer"><LinkedInIcon /></a>
            </div>
            <p className="footer-connect-text">
              UrbanGaon brings more than a decade of experience with it in the
              field of Real-estate Research, Product Planning, Innovative Sales
              &amp; Marketing Strategies, Real Estate Business Re-engineering,
              Hyper growth strategies, Customer Delight Practices, Training
              &amp; skill upgradation and Managing Large-scale land transactions.
            </p>
          </div>
        </div>
      </footer>

      {/* Copyright bar */}
      <div className="footer-bottom">
        &copy; 2024 UrbanGaon. All rights reserved.
      </div>
    </>
  );
}
