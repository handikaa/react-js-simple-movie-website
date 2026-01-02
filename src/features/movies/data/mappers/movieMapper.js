import { Movie } from "../../domain/entities/Movie";

/**
 * Sesuaikan field mapping dengan response API yang kamu pakai.
 */
export function mapMovieDtoToMovie(dto) {
  return Movie({
    id: String(dto.id),
    backdrop_path: dto.backdrop_path ? `https://image.tmdb.org/t/p/w500${dto.backdrop_path}` : dto.backdrop_path,
    poster_path: dto.poster_path ? `https://image.tmdb.org/t/p/w500${dto.poster_path}` : dto.poster_path,
    genre_ids: dto.genre_ids ?? [],
    original_language: dto.original_language ?? "",
    original_title: dto.original_title ?? "",
    overview: dto.overview ?? "",
    popularity: dto.popularity ?? 0.0,
    release_date: dto.release_date ?? dto.release_date ?? "",
    title: dto.title ?? dto.title ?? "",
    vote_average: dto.vote_average ?? dto.vote_average ?? 0.0,
    vote_count: dto.vote_count ?? dto.vote_count ?? 0.0,
    rating: dto.vote_average ?? dto.rating ?? null,
  });
}
