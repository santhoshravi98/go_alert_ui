import { movies } from "../data/mockData";
import { MovieCard } from "./MovieCard";

export function MoviesGrid() {
  return (
    <section className="content-section">
      <div className="section-heading">
        <p className="eyebrow">Upcoming Titles</p>
        <h2>Track high-demand releases before the drop happens.</h2>
      </div>
      <div className="movie-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
}
