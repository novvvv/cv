import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./base.css";
import "./layout.css";
import "./print.css";

export const metadata: Metadata = {
  title: "CHOI DOIL — Backend Engineer",
  description:
    "Backend engineer portfolio of Choi Doil (최도일). Spring Boot / FastAPI / RAG / infra.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

/*
 * 저장된 언어·테마를 첫 페인트 전에 <html> 에 적용한다.
 * 서버는 항상 ja / dark 로 렌더하므로(doildev.com 과 같은 기본값), 클라이언트에서
 * 값이 다르면 하이드레이션 경고가 나는데 그건 suppressHydrationWarning 으로 막는다.
 * (Controls 컴포넌트가 같은 키를 읽고 쓴다)
 */
const bootScript = `
(function () {
  try {
    var r = document.documentElement;
    var l = localStorage.getItem('cv-lang');
    var t = localStorage.getItem('cv-theme');
    if (l === 'ko' || l === 'ja') { r.setAttribute('data-lang', l); r.setAttribute('lang', l); }
    if (t === 'light' || t === 'dark') { r.setAttribute('data-theme', t); }
  } catch (e) {}
})();
`;

/* 글꼴은 doildev.com 과 같은 조합 — 영문 큰 제목 Cormorant Garamond,
   한글 Noto Serif KR, 일본어 화면 Noto Serif JP (모두 SIL OFL). */
const FONTS =
  "https://fonts.googleapis.com/css2" +
  "?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400" +
  "&family=Noto+Serif+KR:wght@400;600" +
  "&family=Noto+Serif+JP:wght@400;600" +
  "&display=swap";

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja" data-lang="ja" data-theme="dark" suppressHydrationWarning>
      <head>
        <Script id="cv-boot" strategy="beforeInteractive">
          {bootScript}
        </Script>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href={FONTS} />
      </head>
      <body>{children}</body>
    </html>
  );
}
