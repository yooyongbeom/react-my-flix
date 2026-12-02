import { createFileRoute } from "@tanstack/react-router";
import z from "zod";
import { MovieCard } from "../components/MovieCard";
import { useQuery } from "@tanstack/react-query";
import { searchQuery } from "../queries/movies";

const searchSchema = z.object({
  keyword: z.string().catch(""), // 없거나 이상한 값이면 ""로
});

export const Route = createFileRoute("/search")({
  validateSearch: searchSchema,
  component: SearchPage,
});

function SearchPage() {
  const { keyword } = Route.useSearch();
  const { data, isLoading, isError } = useQuery(searchQuery(keyword));

  return (
    <main className="flex flex-col gap-6 px-6 pt-24 md:px-12">
      <title>{`${keyword} 검색 | MY-FLIX`}</title>
      <h1 className="text-2xl font-bold">{`${keyword} 검색 결과`}</h1>
      {isLoading && <p className="text-white/60">찾는 중...</p>}
      {isError && <p className="text-brand">검색에 실패했어요</p>}
      {data?.results.length === 0 && (
        <p className="text-white/60">결과가 없어요</p>
      )}

      <div className="grid grid-cols-3 gap-2 md:grid-cols-6">
        {data?.results.map((m) => (
          <MovieCard key={m.id} movie={m} />
        ))}
      </div>
    </main>
  );
}
