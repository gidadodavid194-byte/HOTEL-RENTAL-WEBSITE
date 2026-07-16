import { useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Link } from 'react-router-dom';
import RoomModel from '../components/ThreeD/RoomModel';
import './Rooms.css';

const suites = [
  {
    id: 0,
    name: 'The Presidential Suite',
    price: '$2,500/night',
    image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80',
    desc: 'Our most luxurious offering with panoramic city views. Features a private terrace, butler service, and a bespoke gold-accented interior.',
    size: '250 m²',
    beds: '1 King',
    view: 'City Panorama',
  },
  {
    id: 1,
    name: 'Grand Executive Suite',
    price: '$1,200/night',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80',
    desc: 'Perfect for business and leisure with spacious living areas. A dedicated office, ocean views, and premium tech integrations.',
    size: '160 m²',
    beds: '1 King',
    view: 'Ocean View',
  },
  {
    id: 2,
    name: 'Classic Elegance Room',
    price: '$800/night',
    image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&q=80',
    desc: 'Timeless design and ultimate comfort. Classic architecture meets modern amenities in this beautifully appointed retreat.',
    size: '80 m²',
    beds: '2 Queens',
    view: 'Garden View',
  },
];

const Rooms = () => {
  const [activeSuite, setActiveSuite] = useState(null); // null = no viewer open

  return (
    <div className="rooms-container">
      {/* Header */}
      <section className="rooms-header section text-center">
        <p className="rooms-eyebrow animate-fade-in">LUXURY ACCOMMODATIONS</p>
        <h1 className="animate-fade-in" style={{ color: 'var(--color-primary)', fontSize: '3.5rem' }}>
          Our Suites
        </h1>
        <p className="animate-fade-in" style={{ animationDelay: '0.2s', color: 'var(--color-text-muted)', maxWidth: '600px', margin: '1rem auto' }}>
          Discover our meticulously designed suites. Click <strong style={{ color: 'var(--color-primary)' }}>View 3D Tour</strong> on any suite to explore it interactively.
        </p>
      </section>

      {/* 3D Viewer Panel */}
      {activeSuite !== null && (
        <section className="suite-viewer-section container animate-fade-in">
          <div className="suite-viewer-wrapper">
            <div className="suite-viewer-header">
              <div>
                <span className="viewer-badge">🏨 Interactive 3D Tour</span>
                <h2 className="viewer-title">{suites[activeSuite].name}</h2>
                <p className="viewer-hint">Drag to rotate · Scroll to zoom · Click &amp; drag to explore</p>
              </div>
              <button className="viewer-close" onClick={() => setActiveSuite(null)} aria-label="Close 3D viewer">✕</button>
            </div>

            <div className="suite-viewer-canvas">
              <Canvas
                shadows
                camera={{ position: [4, 3, 6], fov: 50 }}
                gl={{ antialias: true }}
              >
                <Suspense fallback={null}>
                  <RoomModel suiteType={activeSuite} />
                </Suspense>
              </Canvas>

              {/* Loading overlay */}
              <div className="canvas-loading">
                <div className="loading-spinner" />
                <span>Loading 3D Suite…</span>
              </div>

              {/* Corner legend */}
              <div className="viewer-controls-hint">
                <div className="hint-item">🖱 Drag to rotate</div>
                <div className="hint-item">🔍 Scroll to zoom</div>
              </div>
            </div>

            {/* Suite stats */}
            <div className="viewer-stats">
              <div className="stat-item">
                <span className="stat-label">Size</span>
                <span className="stat-value">{suites[activeSuite].size}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Beds</span>
                <span className="stat-value">{suites[activeSuite].beds}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">View</span>
                <span className="stat-value">{suites[activeSuite].view}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Rate</span>
                <span className="stat-value" style={{ color: 'var(--color-primary)' }}>{suites[activeSuite].price}</span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Suite Cards Grid */}
      <section className="suites-grid-section container">
        <div className="suites-grid">
          {suites.map((suite, index) => (
            <div
              key={suite.id}
              className={`suite-card animate-fade-in ${activeSuite === suite.id ? 'suite-card--active' : ''}`}
              style={{ animationDelay: `${0.3 + index * 0.15}s` }}
            >
              <div className="suite-image-wrapper">
                <img src={suite.image} alt={suite.name} className="suite-image" loading="lazy" />
                <div className="suite-overlay">
                  <button
                    className="btn-3d-tour"
                    onClick={() => setActiveSuite(activeSuite === suite.id ? null : suite.id)}
                  >
                    {activeSuite === suite.id ? '✕ Close Tour' : '🎮 View 3D Tour'}
                  </button>
                </div>
                <div className="suite-badge">
                  {suite.size}
                </div>
              </div>
              <div className="suite-info">
                <h3>{suite.name}</h3>
                <p className="suite-desc">{suite.desc}</p>
                <div className="suite-meta">
                  <span className="meta-tag">🛏 {suite.beds}</span>
                  <span className="meta-tag">🌅 {suite.view}</span>
                </div>
                <div className="suite-footer">
                  <span className="suite-price">{suite.price}</span>
                  <Link to="/booking" className="btn-primary" style={{ padding: '0.6rem 1.2rem', fontSize: '0.85rem' }}>
                    Reserve Now
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Rooms;
