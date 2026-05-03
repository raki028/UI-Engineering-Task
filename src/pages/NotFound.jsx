import HeroSection from '../components/HeroSection.jsx';
import Button from '../components/Button.jsx';

function NotFound() {
  return (
    <div className="page-panel page-notfound">
      <HeroSection
        eyebrow="404"
        title="Page Not Found"
        subtitle="The page you're looking for doesn't exist. Please check the URL or navigate back to the home page."
      >
        <Button to="/">Go Home</Button>
      </HeroSection>
    </div>
  );
}

export default NotFound;