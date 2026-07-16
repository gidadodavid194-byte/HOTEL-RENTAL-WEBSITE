import { Link } from 'react-router-dom';
import { Menu, User, PhoneCall } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  return (
    <header className="navbar-header">
      <div className="container navbar-container">
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">✧</span>
          <span className="brand-text">The Grandeur</span>
        </Link>
        
        <nav className="navbar-nav">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/rooms" className="nav-link">Suites</Link>
          <Link to="/booking" className="nav-link">Reservations</Link>
        </nav>
        
        <div className="navbar-actions">
          <button className="icon-btn" aria-label="Contact">
            <PhoneCall size={20} />
          </button>
          <button className="icon-btn" aria-label="Profile">
            <User size={20} />
          </button>
          <Link to="/booking" className="btn-primary nav-book-btn">Book Now</Link>
          <button className="mobile-menu-btn icon-btn">
            <Menu size={24} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
