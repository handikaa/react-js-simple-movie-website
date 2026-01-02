import { useParams, Link } from "react-router-dom";
import { useMovieDetail } from "../../features/movies/presentation/hooks/useMovieDetail";

export default function DetailPage() {
  const { id } = useParams();
  const { data, loading, error } = useMovieDetail(id);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {String(error.message ?? error)}</div>;
  if (!data) return <div>Not found</div>;

  return (
    <div>
      <Link to="/">← Back</Link>
      <h1>{data.title}</h1>
      <p>{data.overview}</p>
      {data.posterUrl ? <img src={data.posterUrl} alt={data.title} /> : null}
    </div>
  );
}
