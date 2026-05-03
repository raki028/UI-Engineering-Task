import HeroSection from '../components/HeroSection.jsx';

function Contact() {
  return (
    <div className="page-panel page-contact">
      <HeroSection
        eyebrow="Contact Us"
        title="Let's build your next NFT collection"
        subtitle="Reach out for design direction, marketplace strategy, or custom onboarding support."
      />

      <section className="contact-grid">
        <article>
          <h2>Talk to our team</h2>
          <p>Email us at <a href="mailto:hello@carboncrunch.xyz">hello@carboncrunch.xyz</a> for project inquiries,
             collaborations, and custom launches.</p>
        </article>
        <article>
          <h2>Office</h2>
          <p>Remote-first studio with global support for collectors and artists.</p>
        </article>
      </section>
    </div>
  );
}

export default Contact;
