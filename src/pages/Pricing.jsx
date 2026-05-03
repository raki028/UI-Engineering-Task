import { NavLink } from 'react-router-dom';
import HeroSection from '../components/HeroSection.jsx';
import PricingCard from '../components/PricingCard.jsx';

function Pricing() {
  return (
    <div className="page-panel page-pricing">
      <HeroSection
        eyebrow="Pricing Plans"
        title="Choose a plan for your NFT journey"
        subtitle="Flexible subscription tiers for collectors, creators and teams with launch-ready tools."
      />

      <section className="pricing-grid">
        <PricingCard
          title="Starter"
          price="$12/mo"
          description="For new collectors and gallery fans."
          features={[
            "Access to trending drops",
            "Basic portfolio analytics",
            "Weekly artist highlights"
          ]}
          buttonText="Start Free"
          buttonTo="/contact"
          featured
        />
        <PricingCard
          title="Creator"
          price="$28/mo"
          description="For artists who want fast launch controls."
          features={[
            "Creator dashboard",
            "Artwork promotion tools",
            "Priority support"
          ]}
          buttonText="Learn More"
          buttonTo="/contact"
        />
        <PricingCard
          title="Pro"
          price="$48/mo"
          description="Advanced collectors and boutique galleries."
          features={[
            "Full analytics suite",
            "Portfolio management",
            "VIP onboarding"
          ]}
          buttonText="Get Started"
          buttonTo="/contact"
        />
      </section>
    </div>
  );
}

export default Pricing;
