import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "../components/Hero";
import { dummyMovies } from "../data/dummy";
import { MovieRow } from "../components/MovieRow";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <main className="flex flex-col gap-10 pb-20">
      <title>홈 | MYFLIX</title>
      <Hero movie={dummyMovies[0]} />
      <MovieRow title="지금 상영 중" movies={dummyMovies} />
      {/* dummyMovies.toReversed()도 됨(ES2023부터 지원) */}
      <MovieRow title="인기 영화" movies={[...dummyMovies].reverse()} />
    </main>
  );
}
