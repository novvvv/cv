import Controls from "@/components/Controls";
import Logo from "@/components/Logo";

/* 상단 바 — 왼쪽 서명 로고(맨 위로), 오른쪽 PDF 저장 · 테마 · 언어. */
export default function TopBar() {
  return (
    <div className="topbar">
      <a className="logo" href="#top" aria-label="Choi Doil — top">
        <Logo height={30} />
      </a>
      <nav className="menu" aria-label="Settings">
        <Controls />
      </nav>
    </div>
  );
}
