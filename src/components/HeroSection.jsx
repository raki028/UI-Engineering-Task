function HeroSection({ eyebrow, title, subtitle, children }) {
  return (
    <section className="panel-hero">
      <div>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        {title && <h1>{title}</h1>}
        {subtitle && <p>{subtitle}</p>}
        {children}
      </div>
    </section>
  );
}

export default HeroSection;