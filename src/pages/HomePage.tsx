import { AlertsFeedList } from "../components/AlertsFeedList";
import { HeroSection } from "../components/HeroSection";
import { MoviesGrid } from "../components/MoviesGrid";

export function HomePage() {
  return (
    <div className="page-stack">
      <HeroSection />
      <MoviesGrid />
      <AlertsFeedList />
    </div>
  );
}
