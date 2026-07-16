import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="container footer-content">
        <div className="footer-brand">
          <h2 className="footer-logo">✧ The Grandeur</h2>
          <p className="footer-desc">
            Experience timeless luxury and modern sophistication. Your perfect escape awaits.
          </p>
        </div>
        <div className="footer-links">
          <div className="link-group">
            <h3>Explore</h3>
            <a href="/rooms">Our Suites</a>
            <a href="/dining">Dining</a>
            <a href="/spa">Wellness Spa</a>
          </div>
          <div className="link-group">
            <h3>Contact</h3>
            <p>123 Luxury Avenue, Beverly Hills, CA 90210</p>
            <p>info@thegrandeur.com</p>
            <p>+1 (800) 123-4567</p>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} The Grandeur Hotel. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
