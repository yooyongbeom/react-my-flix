export type Movie = {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  vote_average: number;
  release_date: string;
};

export type MovieDetail = Movie & {
  tagline: string;
  runtime: number;
  genres: { id: number; name: string }[];
};

export type ListResponse = {
  page: number;
  results: Movie[];
  total_pages: number;
};
