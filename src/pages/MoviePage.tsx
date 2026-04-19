import { Link, useParams } from "react-router-dom";
import { AlertConfigurator } from "../components/AlertConfigurator";
import { movies } from "../data/mockData";

export function MoviePage() {
  const { movieSlug } = useParams();
  const movie = movies.find((item) => item.slug === movieSlug);

  if (!movie) {
    return (
      <section className="panel empty-state">
        <h2>Movie not found</h2>
        <p>The selected title is not part of the current mock catalog.</p>
        <Link to="/" className="primary-button">
          Back to movies
        </Link>
      </section>
    );
  }

  return (
    <div className="detail-layout">
      <section className="panel movie-detail">
        <p className="eyebrow">{movie.language}</p>
        <h1>{movie.title}</h1>
        <p className="movie-stat">{movie.heroStat}</p>
        <p>{movie.synopsis}</p>

        <div className="detail-grid">
          <div>
            <span>Release window</span>
            <strong>{movie.releaseDate}</strong>
          </div>
          <div>
            <span>Genre</span>
            <strong>{movie.genre}</strong>
          </div>
          <div>
            <span>Runtime</span>
            <strong>{movie.runtime}</strong>
          </div>
          <div>
            <span>Primary source</span>
            <a href={movie.sourceLink} target="_blank" rel="noreferrer">
              {movie.sourceName}
            </a>
          </div>
        </div>
      </section>

      <AlertConfigurator movie={movie} />
    </div>
  );
}
