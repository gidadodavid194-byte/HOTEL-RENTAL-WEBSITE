import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import { Sparkles, Wine, Key, RotateCcw } from 'lucide-react';
import HeroModel from '../components/ThreeD/HeroModel';
import './Home.css';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home-container">
      {/* Hero Section — split layout */}
      <section className="home-hero">
        {/* Left: text content */}
        <div className="hero-left">
          <p className="hero-eyebrow animate-fade-in">LUXURY REDEFINED</p>
          <h1 className="hero-title animate-fade-in">
            A Legacy of<br />
            <span className="hero-title-gold">Elegance</span>
          </h1>
          <p className="hero-subtitle animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Immerse yourself in unparalleled luxury. Explore our exquisite suites in stunning 3D before you even arrive.
          </p>
          <div className="hero-cta animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <Link to="/rooms" className="btn-primary" style={{ marginRight: '1rem' }}>View Suites</Link>
            <Link to="/booking" className="btn-outline">Book Now</Link>
          </div>
        </div>

        {/* Right: 3D canvas */}
        <div className="hero-right animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <div className="hero-3d-label">
            <RotateCcw size={12} />
            <span>Interactive 3D — drag to rotate</span>
          </div>
          <div className="hero-canvas-container">
            <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
              <Suspense fallback={null}>
                <HeroModel />
              </Suspense>
            </Canvas>
          </div>
          <div className="hero-canvas-glow" />
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="text-center">
            <p className="rooms-eyebrow">WHY CHOOSE US</p>
            <h2 style={{ color: 'var(--color-primary)', fontSize: '2.5rem' }}>The Grandeur Experience</h2>
            <p style={{ color: 'var(--color-text-muted)', maxWidth: '600px', margin: '1rem auto' }}>
              Where classic architecture meets cutting-edge technology to provide you an unforgettable stay.
            </p>
          </div>

          <div className="features-grid">
            <div className="feature-card glass-panel">
              <div className="feature-icon"><Sparkles size={40} /></div>
              <h3 className="feature-title">Immersive 3D Tours</h3>
              <p className="feature-desc">Step inside our beautifully crafted suites from anywhere in the world using our advanced 3D viewer.</p>
            </div>
            <div className="feature-card glass-panel">
              <div className="feature-icon"><Wine size={40} /></div>
              <h3 className="feature-title">Fine Dining</h3>
              <p className="feature-desc">Indulge your senses at our Michelin-starred restaurants, featuring world-renowned culinary masters.</p>
            </div>
            <div className="feature-card glass-panel">
              <div className="feature-icon"><Key size={40} /></div>
              <h3 className="feature-title">AI Concierge</h3>
              <p className="feature-desc">Experience our 24/7 intelligent voice and chat concierge, ready to assist with any request.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
