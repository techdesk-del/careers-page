"use client";

import { useState } from "react";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      alert(`Thank you for subscribing!`);
      setEmail("");
    }
  };

  return (
    <section className="newsletter-section" aria-label="Subscribe to newsletter">
      <h2 className="newsletter-title">Subscribe to our Newsletter</h2>
      <form
        className="newsletter-form"
        onSubmit={handleSubscribe}
        aria-label="Newsletter subscription form"
      >
        <input
          type="email"
          id="newsletter-email"
          className="newsletter-input"
          placeholder="Your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          aria-label="Email address"
        />
        <button
          type="submit"
          id="newsletter-subscribe-btn"
          className="newsletter-btn"
        >
          Subscribe
        </button>
      </form>
    </section>
  );
}
