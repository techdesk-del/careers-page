import HeroSection from "@/components/HeroSection";
import ExpertiseSection from "@/components/ExpertiseSection";
import CurrentOpenings from "@/components/CurrentOpenings";
import LetsWorkSection from "@/components/LetsWorkSection";
import NewsletterSection from "@/components/NewsletterSection";
import Footer from "@/components/Footer";

export default function CareersPage() {
  return (
    <main>
      {/* Hero Banner — navbar is INSIDE the hero */}
      <HeroSection />

      {/* Expertise & Service Cards */}
      <ExpertiseSection />

      {/* Divider */}
      <div className="section-divider" />

      {/* Current Openings */}
      <CurrentOpenings />

      {/* Divider */}
      <div className="section-divider" />

      {/* Let's Work Together + Application Form */}
      <LetsWorkSection />

      {/* Newsletter */}
      <NewsletterSection />

      {/* Footer */}
      <Footer />
    </main>
  );
}
