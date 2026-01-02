import { request } from "../../../../shared/httpClient";

export const movieApi = {
  getPopular: () => request("movie/now_playing?language=en-US&page=1"),
  getDetail: (id) => request(`/movies/${id}?language=en-US`),
};
