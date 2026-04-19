import { Link } from "react-router-dom";

export function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">Phase 1 · Movie Ticket Alerts</p>
        <h1>Instant verified alerts for ticket drops that do not wait for you.</h1>
        <p className="hero-text">
          Track upcoming movies, lock city and theatre preferences, and jump straight to the booking source once
          availability is verified.
        </p>
        <div className="hero-actions">
          <Link to="/" className="primary-button">
            Explore Movies
          </Link>
          <Link to="/alerts" className="ghost-button">
            View Alerts Feed
          </Link>
        </div>
      </div>

      <div className="hero-panel">
        <div className="metric-card">
          <span>Focus</span>
          <strong>Movies first</strong>
          <p>Generic architecture for events, concerts, and other time-sensitive openings later.</p>
        </div>
        <div className="metric-grid">
          <div>
            <span>Channels</span>
            <strong>Email first</strong>
          </div>
          <div>
            <span>Cities</span>
            <strong>Chennai, Bengaluru</strong>
          </div>
          <div>
            <span>Source model</span>
            <strong>Aggregator only</strong>
          </div>
          <div>
            <span>Promise</span>
            <strong>No blind alerts</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
