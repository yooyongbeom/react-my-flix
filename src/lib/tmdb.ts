import type { ListResponse, MovieDetail } from "../types";

const BASE_URL = "https://api.themoviedb.org/3";

const tmdb = async <T>(
  path: string,
  params: Record<string, string> = {}
): Promise<T> => {
  const query = new URLSearchParams({ language: "ko-KR", ...params });
  const res = await fetch(`${BASE_URL}${path}?${query}`, {
    headers: { Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}` },
  });

  if (!res.ok) throw new Error(`TMDB 요청 실패: ${res.status}`);

  return res.json();
};

export const getNowPlaying = () =>
  tmdb<ListResponse>("/movie/now_playing", { region: "KR" });

export const getPopular = () => tmdb<ListResponse>("/movie/popular");
export const getTopRated = () => tmdb<ListResponse>("/movie/top_rated");
export const getMovie = (id: string) => tmdb<MovieDetail>(`/movie/${id}`);
export const searchMovies = (keyword: string, page = 1) =>
  tmdb<ListResponse>("/search/movie", { query: keyword, page: String(page) });

const NO_IMAGE = "https://placehold.co/500x750/1f1f1f/888?text=No+Image";
export const imamgeUrl = (
  path: string | null,
  size: "w500" | "original" = "w500"
) => (path ? `https://image.tmdb.org/t/p/${size}${path}` : NO_IMAGE);

/* 화살표 함수가 아닌 일반 async function 이게 쓰기 더 편함
async function tmddd<T>(path: string): Promise<T> {
  const rrr = await fetch(path, {
    headers: { Authorization: "a" },
  });
  return rrr.json();
}

export const getMovie2 = (id: string) => tmddd<ListResponse>(`/movie/${id}`);
*/
