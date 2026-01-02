import { useEffect, useMemo, useState } from "react";
import { createMovieRepository } from "../../data/repositories/movieRepositoryImpl.js";
import { getPopularMovies } from "../../domain/usecase/getPopularMovies.js";
// import { getPopularMovies } from "../../domain/usecases/getPopularMovies";

export function useMovies() {
  const repo = useMemo(() => createMovieRepository(), []);

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    (async () => {
      try {
        setLoading(true);
        setError(null);
        const movies = await getPopularMovies(repo);
        setData(movies);
      } catch (e) {
        setError(e);
      } finally {
        setLoading(false);
      }
    })();

    return () => controller.abort();
  }, [repo]);

  return { data, loading, error };
}
