import { queryOptions } from "@tanstack/react-query";
import {
  getMovie,
  getNowPlaying,
  getPopular,
  getTopRated,
  searchMovies,
} from "../lib/tmdb";

export const nowPlayingQuery = queryOptions({
  queryKey: ["movies", "now_playing"],
  queryFn: getNowPlaying,
});

export const popularQuery = queryOptions({
  queryKey: ["movies", "popular"],
  queryFn: getPopular,
});

export const topRatedQuery = queryOptions({
  queryKey: ["movies", "top_rated"],
  queryFn: getTopRated,
});

export const movieQuery = (id: string) => {
  return queryOptions({
    queryKey: ["movie", id],
    queryFn: () => getMovie(id),
  });
};

export const searchQuery = (keyword: string) =>
  queryOptions({
    queryKey: ["search", keyword],
    queryFn: () => searchMovies(keyword),
    enabled: keyword.length > 0,
  });
