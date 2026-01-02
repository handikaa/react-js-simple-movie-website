import { Link } from "react-router-dom";

export default function MovieCard({ movie }) {
  return (
    <Link to={`/movie/${movie.id}`} className="movieCard">
      <div className="moviePosterWrap">{movie.poster_path ? <img className="moviePoster" src={movie.poster_path} alt={movie.title} /> : <div className="moviePosterFallback">No Image</div>}</div>
      <div className="movieMeta">
        <p className="movieTitle">{movie.title}</p>
      </div>
    </Link>
  );
}
