import { alertsFeed } from "../data/mockData";

export function AlertsFeedList() {
  return (
    <section className="panel">
      <div className="section-heading">
        <p className="eyebrow">Live Feed Preview</p>
        <h3>Verified alert history</h3>
      </div>
      <div className="feed-list">
        {alertsFeed.map((item) => (
          <article key={item.id} className="feed-card">
            <div>
              <div className="feed-topline">
                <strong>{item.movieTitle}</strong>
                <span className={`status-badge status-${item.status}`}>{item.status}</span>
              </div>
              <p>
                {item.city} · {item.theatre}
              </p>
              <small>Detected at {item.detectedAt}</small>
            </div>
            <a href={item.sourceLink} target="_blank" rel="noreferrer">
              Source: {item.sourceName}
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
