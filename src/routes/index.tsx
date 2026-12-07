import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "../components/Hero";
import {
  nowPlayingQuery,
  popularQuery,
  topRatedQuery,
} from "../queries/movies";
import { useSuspenseQuery } from "@tanstack/react-query";
import { MovieSlider } from "../components/MovieSlider";

export const Route = createFileRoute("/")({
  loader: ({ context: { queryClient } }) =>
    Promise.all([
      queryClient.query({ ...nowPlayingQuery, staleTime: "static" }),
      queryClient.query({ ...popularQuery, staleTime: "static" }),
      queryClient.query({ ...topRatedQuery, staleTime: "static" }),
    ]),
  pendingComponent: () => (
    <p className="grid h-screen place-items-center text-white/60">Loading...</p>
  ),
  component: Home,
});

function Home() {
  const { data: nowPlaying } = useSuspenseQuery(nowPlayingQuery);
  const { data: popular } = useSuspenseQuery(popularQuery);
  const { data: topRated } = useSuspenseQuery(topRatedQuery);

  return (
    <main className="flex flex-col gap-10 pb-20">
      <title>홈 | MYFLIX</title>
      <Hero movie={nowPlaying.results[0]} />
      <MovieSlider title="지금 상영 중" movies={nowPlaying.results.slice(1)} />
      {/* dummyMovies.toReversed()도 됨(ES2023부터 지원) */}
      <MovieSlider title="인기 영화" movies={popular.results} />
      <MovieSlider title="높은 평점" movies={topRated.results} />
    </main>
  );
}
