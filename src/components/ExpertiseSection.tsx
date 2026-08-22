"use client";

import Link from "next/link";

// ─── SVG ICONS ─── clean, no <text> elements ───────────────────────────

function RealEstateResearchIcon() {
  return (
    <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="35" cy="40" r="20" stroke="#1a1a2e" strokeWidth="2" />
      <ellipse cx="35" cy="40" rx="8" ry="20" stroke="#1a1a2e" strokeWidth="1.5" />
      <line x1="15" y1="40" x2="55" y2="40" stroke="#1a1a2e" strokeWidth="1.5" />
      <path d="M17 32 Q35 36 53 32" stroke="#1a1a2e" strokeWidth="1.3" fill="none" />
      <path d="M17 48 Q35 52 53 48" stroke="#1a1a2e" strokeWidth="1.3" fill="none" />
      <circle cx="35" cy="40" r="20" fill="#2196F3" fillOpacity="0.10" />
      {/* Arrow */}
      <path d="M52 20 L62 20 L62 30" stroke="#E87722" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M52 30 L62 20" stroke="#E87722" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="35" cy="38" r="3" fill="#2196F3" />
      <path d="M35 41 L35 46" stroke="#2196F3" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function LandAcquisitionIcon() {
  return (
    <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="12" y="44" width="11" height="16" rx="1.5" fill="#2196F3" stroke="#1a1a2e" strokeWidth="1.5" />
      <rect x="28" y="33" width="11" height="27" rx="1.5" fill="#2196F3" stroke="#1a1a2e" strokeWidth="1.5" />
      <rect x="44" y="22" width="11" height="38" rx="1.5" fill="#2196F3" stroke="#1a1a2e" strokeWidth="1.5" />
      <line x1="8" y1="60" x2="68" y2="60" stroke="#1a1a2e" strokeWidth="2" strokeLinecap="round" />
      {/* Upward arrow */}
      <path d="M60 18 L68 10" stroke="#1a1a2e" strokeWidth="2" strokeLinecap="round" />
      <path d="M68 10 L68 20" stroke="#1a1a2e" strokeWidth="2" strokeLinecap="round" />
      <path d="M68 10 L58 10" stroke="#1a1a2e" strokeWidth="2" strokeLinecap="round" />
      {/* Dots */}
      <circle cx="17.5" cy="41" r="2.5" fill="white" stroke="#1a1a2e" strokeWidth="1" />
      <circle cx="33.5" cy="30" r="2.5" fill="white" stroke="#1a1a2e" strokeWidth="1" />
      <circle cx="49.5" cy="19" r="2.5" fill="white" stroke="#1a1a2e" strokeWidth="1" />
      <circle cx="63" cy="24" r="2.5" fill="#E87722" />
    </svg>
  );
}

function ProductPlanningIcon() {
  return (
    <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Piggy bank body */}
      <ellipse cx="40" cy="48" rx="19" ry="14" fill="#2196F3" fillOpacity="0.15" stroke="#1a1a2e" strokeWidth="2" />
      {/* Snout */}
      <ellipse cx="56" cy="50" rx="5" ry="4" fill="white" stroke="#1a1a2e" strokeWidth="1.5" />
      <circle cx="54.5" cy="49.5" r="1" fill="#1a1a2e" />
      <circle cx="57.5" cy="49.5" r="1" fill="#1a1a2e" />
      {/* Ear */}
      <ellipse cx="30" cy="37" rx="4" ry="5" fill="#2196F3" stroke="#1a1a2e" strokeWidth="1.5" />
      {/* Eye */}
      <circle cx="37" cy="44" r="1.5" fill="#1a1a2e" />
      {/* Coin slot */}
      <rect x="36" y="35" width="8" height="2.5" rx="1.2" fill="#1a1a2e" />
      {/* Legs */}
      <rect x="27" y="59" width="5" height="7" rx="2" fill="#1a1a2e" />
      <rect x="35" y="59" width="5" height="7" rx="2" fill="#1a1a2e" />
      <rect x="43" y="59" width="5" height="7" rx="2" fill="#1a1a2e" />
      {/* Coin */}
      <circle cx="50" cy="24" r="7" fill="#E87722" stroke="#1a1a2e" strokeWidth="1.5" />
      {/* Dollar sign on coin — drawn with paths, no text */}
      <line x1="50" y1="19" x2="50" y2="29" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M47 21.5 Q50 20 53 21.5" stroke="white" strokeWidth="1.3" fill="none" strokeLinecap="round" />
      <path d="M47 26.5 Q50 28 53 26.5" stroke="white" strokeWidth="1.3" fill="none" strokeLinecap="round" />
      {/* Decoration dots */}
      <circle cx="18" cy="42" r="2" fill="#2196F3" />
      <circle cx="66" cy="40" r="2" fill="#2196F3" />
      {/* Plus sign top-left — paths only */}
      <line x1="18" y1="28" x2="18" y2="34" stroke="#1a1a2e" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="15" y1="31" x2="21" y2="31" stroke="#1a1a2e" strokeWidth="1.5" strokeLinecap="round" />
      {/* Plus sign top-right */}
      <line x1="64" y1="28" x2="64" y2="34" stroke="#2196F3" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="61" y1="31" x2="67" y2="31" stroke="#2196F3" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function MarketingIcon() {
  return (
    <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Document */}
      <rect x="18" y="20" width="28" height="36" rx="3" fill="white" stroke="#1a1a2e" strokeWidth="2" />
      <rect x="18" y="20" width="5" height="36" rx="2" fill="#2196F3" />
      <line x1="27" y1="30" x2="40" y2="30" stroke="#2196F3" strokeWidth="2" strokeLinecap="round" />
      <line x1="27" y1="36" x2="40" y2="36" stroke="#1a1a2e" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="27" y1="42" x2="36" y2="42" stroke="#1a1a2e" strokeWidth="1.5" strokeLinecap="round" />
      {/* Person */}
      <circle cx="57" cy="28" r="5" stroke="#1a1a2e" strokeWidth="1.5" fill="#2196F3" fillOpacity="0.15" />
      <path d="M57 33 L57 44" stroke="#1a1a2e" strokeWidth="2" strokeLinecap="round" />
      <path d="M57 44 L52 54" stroke="#1a1a2e" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M57 44 L62 54" stroke="#1a1a2e" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M51 37 L57 40 L63 37" stroke="#1a1a2e" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      {/* Star */}
      <path d="M57 18 L58.2 21.6 L62 21.6 L59 23.8 L60.2 27.4 L57 25.2 L53.8 27.4 L55 23.8 L52 21.6 L55.8 21.6 Z" fill="#E87722" />
      {/* Side dots */}
      <circle cx="10" cy="32" r="2" fill="#2196F3" />
      <circle cx="10" cy="42" r="2" fill="#E87722" />
    </svg>
  );
}

function HyperGrowthIcon() {
  return (
    <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Donut — bg track */}
      <circle cx="40" cy="44" r="20" fill="none" stroke="#e8e8e8" strokeWidth="11" />
      {/* Blue segment ~65% */}
      <circle cx="40" cy="44" r="20" fill="none" stroke="#2196F3" strokeWidth="11"
        strokeDasharray="82 126" strokeDashoffset="31.5" strokeLinecap="round" />
      {/* Dark segment ~20% */}
      <circle cx="40" cy="44" r="20" fill="none" stroke="#1a1a2e" strokeWidth="11"
        strokeDasharray="25 126" strokeDashoffset="-51" strokeLinecap="round" />
      {/* White center */}
      <circle cx="40" cy="44" r="9" fill="white" />
      {/* Arrow pointer stem */}
      <line x1="40" y1="24" x2="40" y2="18" stroke="#1a1a2e" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="33" y1="26" x2="30" y2="22" stroke="#1a1a2e" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="47" y1="26" x2="50" y2="22" stroke="#1a1a2e" strokeWidth="1.5" strokeLinecap="round" />
      {/* Corner accent dots */}
      <circle cx="64" cy="30" r="2.5" fill="#2196F3" />
      <circle cx="64" cy="24" r="1.5" fill="#1a1a2e" />
      <circle cx="14" cy="32" r="2" fill="#E87722" />
      {/* Minus line decoration */}
      <line x1="10" y1="50" x2="18" y2="50" stroke="#1a1a2e" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function CustomerDelightIcon() {
  return (
    <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Person head */}
      <circle cx="34" cy="26" r="8" fill="#2196F3" fillOpacity="0.15" stroke="#1a1a2e" strokeWidth="2" />
      {/* Person body */}
      <path d="M20 54 C20 44 26 40 34 40 C42 40 48 44 48 54" stroke="#1a1a2e" strokeWidth="2" strokeLinecap="round" fill="none" />
      {/* Wrench */}
      <circle cx="57" cy="20" r="5" fill="none" stroke="#1a1a2e" strokeWidth="2" />
      <path d="M54 23 L62 33" stroke="#1a1a2e" strokeWidth="3" strokeLinecap="round" />
      <path d="M60 31 L66 37" stroke="#1a1a2e" strokeWidth="3" strokeLinecap="round" />
      <circle cx="65" cy="38" r="3" fill="none" stroke="#1a1a2e" strokeWidth="1.5" />
      {/* Sparkle diamond */}
      <path d="M58 46 L60 50 L62 46 L60 42 Z" fill="#E87722" />
      {/* Plus signs — paths only */}
      <line x1="12" y1="28" x2="12" y2="34" stroke="#2196F3" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="9" y1="31" x2="15" y2="31" stroke="#2196F3" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="58" y1="58" x2="58" y2="64" stroke="#2196F3" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="55" y1="61" x2="61" y2="61" stroke="#2196F3" strokeWidth="1.5" strokeLinecap="round" />
      {/* Dots */}
      <circle cx="20" cy="40" r="1.5" fill="#E87722" />
      <circle cx="56" cy="42" r="1.5" fill="#1a1a2e" />
    </svg>
  );
}

// Circle arrow for READ MORE
function CircleArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.2" />
      <path d="M6 8H10M8.5 6L10.5 8L8.5 10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  id: string;
}

function ServiceCard({ icon, title, id }: ServiceCardProps) {
  return (
    <div className="service-card" id={id}>
      <div className="service-card-icon-wrap">{icon}</div>
      <p className="service-card-title">{title}</p>
      <a href="/" className="service-card-link">
        READ MORE <CircleArrowIcon />
      </a>
    </div>
  );
}

export default function ExpertiseSection() {
  return (
    <>
      {/* Text left + 2 cards right */}
      <section className="expertise-section" aria-label="Our expertise areas">
        <div className="expertise-inner">
          <p className="expertise-text">
            With data driven research oriented spirit and hundreds of curious
            and courageous minds, we have the expertise to go deep with the
            real estate brands – and we have fun doing it.
          </p>
          <div className="expertise-cards-grid">
            <ServiceCard id="real-estate-research-card" icon={<RealEstateResearchIcon />} title="Real Estate Research" />
            <ServiceCard id="land-acquisition-card" icon={<LandAcquisitionIcon />} title="Land Acquisition" />
          </div>
        </div>
      </section>

      {/* 4 cards full width */}
      <section className="four-cards-section" aria-label="Our service offerings">
        <div className="four-cards-grid">
          <ServiceCard id="product-planning-card" icon={<ProductPlanningIcon />} title="Product Planning" />
          <ServiceCard id="marketing-sales-card" icon={<MarketingIcon />} title="Marketing & Sales Strategy" />
          <ServiceCard id="hyper-growth-card" icon={<HyperGrowthIcon />} title="Hyper Growth Strategies" />
          <ServiceCard id="customer-delight-card" icon={<CustomerDelightIcon />} title="Customer Delight Practices" />
        </div>
      </section>
    </>
  );
}
