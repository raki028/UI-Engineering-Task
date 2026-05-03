import Button from './Button.jsx';

function PricingCard({ title, price, description, features, buttonText, buttonTo, featured = false }) {
  return (
    <article className={`pricing-card ${featured ? 'featured' : ''}`}>
      <span>{title}</span>
      <h2>{price}</h2>
      <p>{description}</p>
      <ul>
        {features.map((feature, index) => (
          <li key={index}>{feature}</li>
        ))}
      </ul>
      <Button className="button-primary" to={buttonTo}>
        {buttonText}
      </Button>
    </article>
  );
}

export default PricingCard;