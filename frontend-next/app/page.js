import HeaderNav from "../components/HeaderNav";
import HomeHero from "../components/HomeHero";
import Explore from "../components/Explore";
import MovieList from "../components/MovieList";
import { MovieAPI } from "../services/movieApi";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [popularMovies, comingSoonMovies] = await Promise.all([
    MovieAPI.getPopularMovies().catch(() => []),
    MovieAPI.getComingSoonMovies().catch(() => []),
  ]);

  return (
    <>
      <HeaderNav />

      <main className="page-shell">
        <HomeHero />
        <Explore />

        <section className="section-block">
          <div className="section-block__head">
            <p className="eyebrow">熱門電影</p>
            <h2>現在最受歡迎的電影</h2>
          </div>
          <MovieList movies={(popularMovies || []).slice(0, 3)} />
          <div className="hero__actions">
            <Link className="button button--ghost" href="/popular">
              查看完整熱門電影
            </Link>
          </div>
        </section>

        <section className="section-block">
          <div className="section-block__head">
            <p className="eyebrow">即將上映</p>
            <h2>準備上映的新片</h2>
          </div>
          <MovieList movies={(comingSoonMovies || []).slice(0, 2)} upcoming />
          <div className="hero__actions">
            <Link className="button button--ghost" href="/coming-soon">
              查看完整即將上映
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
