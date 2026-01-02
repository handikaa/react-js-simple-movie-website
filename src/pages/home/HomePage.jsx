import { useMovies } from "../../features/movies/presentation/hooks/useMovies";
import HeroCarousel from "../../features/movies/presentation/components/HeroCarousel";
import NowPlayingSection from "../../features/movies/presentation/components/NowPlayingSection";
import UpcomingSection from "../../features/movies/presentation/components/UpcomingSection";
import "./HomePage.css";

export default function HomePage() {
  const { data, loading, error } = useMovies();

  // Loading & error tetap render minimal layout (biar hero tidak blank total)
  if (loading) return <div className="pageState">Loading...</div>;
  if (error) return <div className="pageState">Error: {String(error.message ?? error)}</div>;

  return (
    <div className="home">
      <HeroCarousel movies={data} />

      <NowPlayingSection movies={data} />

      {/* 3) UPCOMING (statis dulu) */}
      <UpcomingSection />
    </div>
  );
}
