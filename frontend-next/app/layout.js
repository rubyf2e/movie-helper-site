import "./globals.scss";
import { GenreProvider } from "../contexts/GenreContext";
import GlobalWidgets from "../components/GlobalWidgets";
import Footer from "../components/Footer";

export const metadata = {
  title: "電影小幫手 Next.js",
  description: "使用 Next.js 重做的電影小幫手首頁與電影探索頁面。",
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-Hant-TW" data-scroll-behavior="smooth">
      <body>
        <GenreProvider>
          {children}
          <Footer />
          <GlobalWidgets />
        </GenreProvider>
      </body>
    </html>
  );
}
