import HeaderNav from "../../components/HeaderNav";
import SearchBox from "../../components/SearchBox";

export const dynamic = "force-dynamic";

export default function SearchPage() {
  return (
    <>
      <HeaderNav />
      <main className="page-shell">
        <section>
          <h2>電影搜尋</h2>
          <SearchBox />
        </section>
      </main>
    </>
  );
}
