import MovieCard from "./MovieCard";

const mockUpcoming = [
  {
    id: "up-1",
    title: "Upcoming Release",
    posterUrl: "https://via.placeholder.com/300x450?text=Upcoming+1",
  },
  {
    id: "up-2",
    title: "Upcoming Release",
    posterUrl: "https://via.placeholder.com/300x450?text=Upcoming+2",
  },
  {
    id: "up-3",
    title: "Upcoming Release",
    posterUrl: "https://via.placeholder.com/300x450?text=Upcoming+3",
  },
  {
    id: "up-4",
    title: "Upcoming Release",
    posterUrl: "https://via.placeholder.com/300x450?text=Upcoming+4",
  },
];

export default function UpcomingSection() {
  return (
    <section className="section">
      <div className="sectionHeader">
        <h2 className="sectionTitle">UPCOMING</h2>
        <button className="pillButton">SEE ALL</button>
      </div>

      <div className="movieGrid">
        {mockUpcoming.map((m) => (
          <MovieCard key={m.id} movie={m} />
        ))}
      </div>
    </section>
  );
}
