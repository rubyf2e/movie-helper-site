import HeaderNav from "../../components/HeaderNav";
import MovieList from "../../components/MovieList";
import { MovieAPI } from "../../services/movieApi";

export const dynamic = "force-dynamic";

export default async function ComingSoonPage() {
  const movies = await MovieAPI.getComingSoonMovies().catch(() => []);

  return (
    <>
      <HeaderNav />
      <main className="page-shell">
        <section>
          <h2>即將上映</h2>
          <MovieList movies={movies} upcoming />
        </section>
      </main>
    </>
  );
}
