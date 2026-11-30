import { dummyMovies } from "../data/dummy";
import { MovieCard } from "../components/MovieCard";
import { useSearchParams } from "react-router";

export const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const keyword = searchParams.get("keyword") ?? "";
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
};
