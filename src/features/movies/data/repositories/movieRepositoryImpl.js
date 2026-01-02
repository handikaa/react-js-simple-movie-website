import { movieApi } from "../api/movieApi";
import { mapMovieDtoToMovie } from "../mappers/movieMapper";

export function createMovieRepository() {
  return {
    async getPopular() {
      const res = await movieApi.getPopular();
      // asumsi res adalah { results: [] } atau [] -> fleksibel
      const items = Array.isArray(res) ? res : res?.results ?? [];
      return items.map(mapMovieDtoToMovie);
    },

    async getDetail(id) {
      const dto = await movieApi.getDetail(id);
      return mapMovieDtoToMovie(dto);
    },
  };
}
