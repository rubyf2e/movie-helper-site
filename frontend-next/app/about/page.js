import HeaderNav from "../../components/HeaderNav";
import About from "../../components/About";

export const dynamic = "force-dynamic";

export default function AboutPage() {
  return (
    <>
      <HeaderNav />
      <main className="page-shell">
        <About />
      </main>
    </>
  );
}
