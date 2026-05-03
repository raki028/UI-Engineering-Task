import HeroSection from '../components/HeroSection.jsx';

function About() {
  return (
    <div className="page-panel page-about">
      <HeroSection
        eyebrow="About Carbon Crunch"
        title="Designing the future of NFT discovery"
        subtitle="Carbon Crunch is a modern vault for digital art collectors, offering curated drops, artist discovery, and responsive marketplace tools."
      />

      <section className="panel-grid">
        <article>
          <h2>Our mission</h2>
          <p>
            We help creators launch premium collections and support collectors with clear
            discovery paths, transparent pricing, and polished experiences.
          </p>
        </article>
        <article>
          <h2>What we build</h2>
          <p>
            Responsive landing pages, product galleries, listing analytics, social drops, and
            trust-first marketplace features.
          </p>
        </article>
        <article>
          <h2>Who we serve</h2>
          <p>
            Artists, collectors, and NFT communities that want a trusted, beautiful space to
            showcase and trade digital art.
          </p>
        </article>
      </section>
    </div>
  );
}

export default About;
