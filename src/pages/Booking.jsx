import './Booking.css';

const Booking = () => {
  return (
    <div className="booking-container container">
      <div className="booking-content glass-panel animate-fade-in">
        <h1 style={{ color: 'var(--color-primary)', textAlign: 'center', marginBottom: '2rem' }}>Complete Your Reservation</h1>
        
        <form className="booking-form" onSubmit={(e) => e.preventDefault()}>
          <div className="form-row">
            <div className="form-group">
              <label>Check-in Date</label>
              <input type="date" className="form-control" />
            </div>
            <div className="form-group">
              <label>Check-out Date</label>
              <input type="date" className="form-control" />
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label>Guests</label>
              <select className="form-control">
                <option>1 Adult</option>
                <option>2 Adults</option>
                <option>2 Adults, 1 Child</option>
                <option>2 Adults, 2 Children</option>
              </select>
            </div>
            <div className="form-group">
              <label>Suite Type</label>
              <select className="form-control">
                <option>The Presidential Suite</option>
                <option>Grand Executive</option>
                <option>Classic Elegance</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Special Requests</label>
            <textarea className="form-control" rows="4" placeholder="Any special requirements during your stay?"></textarea>
          </div>

          <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '1rem' }}>Confirm Reservation</button>
        </form>
      </div>
    </div>
  );
};

export default Booking;
