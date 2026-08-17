import HeaderNav from "../../components/HeaderNav";
import MovieList from "../../components/MovieList";
import { MovieAPI } from "../../services/movieApi";

export const dynamic = "force-dynamic";

export default async function PopularPage() {
  const movies = await MovieAPI.getPopularMovies().catch(() => []);

  return (
    <>
      <HeaderNav />
      <main className="page-shell">
        <section>
          <h2>熱門電影</h2>
          <MovieList movies={movies} />
        </section>
      </main>
    </>
  );
}
