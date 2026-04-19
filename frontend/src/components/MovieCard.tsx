import { Link } from "react-router-dom";
import { Movie } from "../types";

type Props = {
  movie: Movie;
};

export function MovieCard({ movie }: Props) {
  return (
    <article className="movie-card" style={{ background: movie.imageAccent }}>
      <div className="movie-card__meta">
        <span>{movie.language}</span>
        <span>{movie.releaseDate}</span>
      </div>
      <h3>{movie.title}</h3>
      <p>{movie.synopsis}</p>
      <div className="movie-card__footer">
        <div>
          <small>{movie.genre}</small>
          <strong>{movie.runtime}</strong>
        </div>
        <Link to={`/movies/${movie.slug}`}>Set alert</Link>
      </div>
    </article>
  );
}
