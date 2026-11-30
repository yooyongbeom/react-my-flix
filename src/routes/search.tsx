import { createFileRoute } from "@tanstack/react-router";
import z from "zod";
import { dummyMovies } from "../data/dummy";
import { MovieCard } from "../components/MovieCard";

const searchSchema = z.object({
  keyword: z.string().catch(""), // 없거나 이상한 값이면 ""로
});

export const Route = createFileRoute("/search")({
  validateSearch: searchSchema,
  component: SearchPage,
});

function SearchPage() {
  const { keyword } = Route.useSearch();
  const results = dummyMovies.filter((m) => m.title.includes(keyword));

  return (
    <main className="flex flex-col gap-6 px-6 pt-24 md:px-12">
      <title>{`${keyword} 검색 | MY-FLIX`}</title>
      <h1 className="text-2xl font-bold">{`${keyword} 검색 결과`}</h1>
      <div className="grid grid-cols-3 gap-2 md:grid-cols-6">
        {results.map((m) => (
          <MovieCard key={m.id} movie={m} />
        ))}
      </div>
    </main>
  );
}
