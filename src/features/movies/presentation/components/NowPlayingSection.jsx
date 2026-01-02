import MovieCard from "./MovieCard";

export default function NowPlayingSection({ movies = [] }) {
  return (
    <section className="section">
      <div className="sectionHeader">
        <h2 className="sectionTitle">NOW PLAYING</h2>
        <button className="pillButton">SEE ALL</button>
      </div>

      <div className="movieGrid">
        {movies.slice(0, 10).map((m) => (
          <MovieCard key={m.id} movie={m} />
        ))}
      </div>
    </section>
  );
}
