import { AlertsFeedList } from "../components/AlertsFeedList";

export function AlertsPage() {
  return (
    <div className="page-stack">
      <section className="panel page-intro">
        <p className="eyebrow">Alerts Feed</p>
        <h1>Every alert should explain where it came from.</h1>
        <p>
          Feed entries show the movie, city, theatre, source, and detection time so users can trust the redirect.
        </p>
      </section>
      <AlertsFeedList />
    </div>
  );
}
