import { Routes, Route, NavLink } from 'react-router-dom';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Pricing from './pages/Pricing.jsx';
import Contact from './pages/Contact.jsx';
import NotFound from './pages/NotFound.jsx';
import Button from './components/Button.jsx';

function App() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">CC</span>
          <div>
            <p>Carbon Crunch</p>
            <small>NFT Marketplace</small>
          </div>
        </div>

        <nav className="site-nav">
          <NavLink to="/about" className={({ isActive }) => (isActive ? 'active' : '')}>
            About us
          </NavLink>
          <NavLink to="/pricing" className={({ isActive }) => (isActive ? 'active' : '')}>
            Pricing
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => (isActive ? 'active' : '')}>
            Contact
          </NavLink>
        </nav>

        <Button className="button-primary nav-cta" to="/contact">
          Connect Wallet
        </Button>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <footer className="footer-bar footer-nftme">
        <div className="footer-top">
          <div className="footer-brand">
            <span className="footer-mark">CC</span>
            <p>Carbon Crunch</p>
          </div>
          <div className="footer-links">
            <a href="#explore">Explore</a>
            <a href="#featured">Marketplace</a>
            <a href="#collections">Artists</a>
            <a href="/contact">Contact</a>
          </div>
          <div className="footer-social">
            <a href="https://instagram.com" aria-label="Instagram" target="_blank" rel="noreferrer">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <linearGradient id="igGrad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#feda75" />
                  <stop offset="0.3" stopColor="#fa7e1e" />
                  <stop offset="0.6" stopColor="#d62976" />
                  <stop offset="1" stopColor="#962fbf" />
                </linearGradient>
                <rect x="3" y="3" width="18" height="18" rx="5" stroke="url(#igGrad)" strokeWidth="2" />
                <path d="M16.5 7.5H16.51" stroke="url(#igGrad)" strokeWidth="2" strokeLinecap="round" />
                <circle cx="12" cy="12" r="3.5" stroke="url(#igGrad)" strokeWidth="2" />
              </svg>
            </a>
            <a href="https://facebook.com" aria-label="Facebook" target="_blank" rel="noreferrer">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 3H16C13.2386 3 11 5.23858 11 8V10H9V13H11V21H14V13H17.5L18 10H14V8.5C14 7.67157 14.6716 7 15.5 7H18V3Z" fill="#1877F2" />
              </svg>
            </a>
            <a href="https://twitter.com" aria-label="Twitter" target="_blank" rel="noreferrer">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22 5.92C21.13 6.29 20.2 6.54 19.22 6.66C20.22 6.08 21.01 5.16 21.4 4.06C20.47 4.57 19.44 4.92 18.34 5.09C17.46 4.18 16.2 3.6 14.85 3.6C12.35 3.6 10.31 5.64 10.31 8.14C10.31 8.47 10.34 8.78 10.4 9.09C7.28 8.93 4.5 7.37 2.53 5.09C2.16 5.69 1.95 6.39 1.95 7.15C1.95 8.72 2.84 10.08 4.17 10.86C3.39 10.84 2.66 10.61 2.03 10.23V10.27C2.03 12.46 3.59 14.26 5.64 14.65C5.33 14.75 5 14.8 4.66 14.8C4.41 14.8 4.17 14.77 3.94 14.71C4.42 16.48 6.02 17.79 7.93 17.82C6.37 19.02 4.43 19.68 2.36 19.68C2.03 19.68 1.7 19.67 1.38 19.63C3.31 20.91 5.57 21.68 7.99 21.68C14.83 21.68 18.82 16.6 18.82 11.28C18.82 11.12 18.81 10.96 18.8 10.81C19.76 10.15 20.55 9.29 21.14 8.3L22 5.92Z" fill="#1DA1F2" />
              </svg>
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>
            Privacy policy
            <span>|</span>
            Copyright @ Kartik Bansal 2026. All Rights Reserved.
            <span>|</span>
            Terms of service
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
