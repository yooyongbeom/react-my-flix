import type { Movie } from "../types";

export const dummyMovies: Movie[] = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  title: `영화 ${i + 1}`,
  overview: `dummy 설명`,
  poster_path: `https://picsum.photos/seed/poster${i}/300/450`,
  backdrop_path: `https://picsum.photos/seed/backdrop${i}/1280/720`,
  vote_average: 7 + (i % 3),
  release_date: "2026-01-01",
}));
