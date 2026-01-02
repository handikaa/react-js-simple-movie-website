import { useEffect, useMemo, useState } from "react";
import { createMovieRepository } from "../../data/repositories/movieRepositoryImpl";
import { getMovieDetail } from "../../domain/usecase/getMovieDetail";

export function useMovieDetail(id) {
  const repo = useMemo(() => createMovieRepository(), []);

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;

    (async () => {
      try {
        setLoading(true);
        setError(null);
        const movie = await getMovieDetail(repo, id);
        setData(movie);
      } catch (e) {
        setError(e);
      } finally {
        setLoading(false);
      }
    })();
  }, [repo, id]);

  return { data, loading, error };
}
