import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { MovieRow } from "./components/MovieRow";
import { ProfileContext } from "./contexts/ProfileContext";
import { dummyMovies } from "./data/dummy";

const App = () => {
  return (
    <ProfileContext value={{ name: "나", color: "bg-sky-500" }}>
      <title>홈 | MYFLIX</title>
      <Header />
      <main className="flex flex-col gap-10 pb-20">
        <Hero movie={dummyMovies[0]} />
        <MovieRow title="지금 상영 중" movies={dummyMovies} />
        {/* dummyMovies.toReversed()도 됨(ES2023부터 지원) */}
        <MovieRow title="인기 영화" movies={[...dummyMovies].reverse()} />
      </main>
    </ProfileContext>
  );
};

export default App;
