import './Rooms.css';
import { Link } from 'react-router-dom';

const suites = [
  { id: 1, name: 'The Presidential Suite', price: '$2,500/night', image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80', desc: 'Our most luxurious offering with panoramic city views.' },
  { id: 2, name: 'Grand Executive', price: '$1,200/night', image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80', desc: 'Perfect for business and leisure with spacious living areas.' },
  { id: 3, name: 'Classic Elegance', price: '$800/night', image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&q=80', desc: 'Timeless design and ultimate comfort.' },
];

const Rooms = () => {
  return (
    <div className="rooms-container">
      <section className="rooms-header section text-center">
        <h1 className="animate-fade-in" style={{ color: 'var(--color-primary)', fontSize: '3.5rem' }}>Our Suites</h1>
        <p className="animate-fade-in" style={{ animationDelay: '0.2s', color: 'var(--color-text-muted)', maxWidth: '600px', margin: '1rem auto' }}>
          Discover our meticulously designed suites, each offering a unique blend of classic elegance and modern comfort.
        </p>
      </section>

      <section className="suites-grid-section container">
        <div className="suites-grid">
          {suites.map((suite, index) => (
            <div key={suite.id} className="suite-card animate-fade-in" style={{ animationDelay: `${0.3 + index * 0.1}s` }}>
              <div className="suite-image-wrapper">
                <img src={suite.image} alt={suite.name} className="suite-image" />
                <div className="suite-overlay">
                  <button className="btn-outline">View 3D Tour</button>
                </div>
              </div>
              <div className="suite-info">
                <h3>{suite.name}</h3>
                <p className="suite-desc">{suite.desc}</p>
                <div className="suite-footer">
                  <span className="suite-price">{suite.price}</span>
                  <Link to="/booking" className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}>Reserve</Link>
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
