import Controls from "@/components/Controls";

const EXTERNAL = { target: "_blank", rel: "noopener" } as const;

/* 머리 — 작은 직함, 큰 영문 이름(Cormorant Garamond), 그 아래 가로 한 줄 메뉴.
   doildev.com 메인의 'DOILDEV' 제목 + 메뉴와 같은 구성. */
export default function Masthead() {
  return (
    <header id="about">
      <p className="kicker">Backend Engineer</p>
      <h1 className="title">Choi Doil</h1>
      <nav className="menu" aria-label="Menu">
        <a href="https://doildev.com/" {...EXTERNAL}>Blog</a>
        <a href="https://novlog.tistory.com/" {...EXTERNAL}>nov.Zip</a>
        <a href="https://github.com/novvvv" {...EXTERNAL}>GitHub</a>
        <Controls />
      </nav>
    </header>
  );
}
