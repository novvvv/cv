"use client";

type Lang = "ja" | "ko";

const LANG_KEY = "cv-lang";
const THEME_KEY = "cv-theme";

function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {}
}

/* 상단 바의 PDF 저장 · 테마 · 언어 버튼.
   PDF 저장은 브라우저 인쇄 창을 연다 (print.css 가 A4 지면으로 바꾼다).
   실제 전환은 <html> 의 data-lang / data-theme 속성으로만 이뤄지고,
   버튼에 보이는 글자도 CSS 가 그 속성을 보고 고른다 — 그래서 상태가
   필요 없고, 새로고침 직후에도 글자가 깜빡이지 않는다.
   - 테마 버튼: 바꿀 모드의 이름 (다크일 때 'ライト / 라이트')
   - 언어 버튼: 지금이 아닌 다른 언어 하나 */
export default function Controls() {
  function applyLang(next: Lang) {
    const r = document.documentElement;
    r.setAttribute("data-lang", next);
    r.setAttribute("lang", next);
    save(LANG_KEY, next);
  }

  function toggleTheme() {
    const r = document.documentElement;
    const next = r.getAttribute("data-theme") === "dark" ? "light" : "dark";
    r.setAttribute("data-theme", next);
    save(THEME_KEY, next);
  }

  return (
    <>
      <button type="button" onClick={() => window.print()}>
        <span lang="ja">PDF 保存</span>
        <span lang="ko">PDF 저장</span>
      </button>
      <button type="button" onClick={toggleTheme}>
        <span className="to-light">
          <span lang="ja">ライト<span className="visually-hidden">モードに切り替え</span></span>
          <span lang="ko">라이트<span className="visually-hidden"> 모드로 바꾸기</span></span>
        </span>
        <span className="to-dark">
          <span lang="ja">ダーク<span className="visually-hidden">モードに切り替え</span></span>
          <span lang="ko">다크<span className="visually-hidden"> 모드로 바꾸기</span></span>
        </span>
      </button>
      <button type="button" className="lang lang-ko" lang="ko" onClick={() => applyLang("ko")}>
        한국어
      </button>
      <button type="button" className="lang lang-ja" lang="ja" onClick={() => applyLang("ja")}>
        日本語
      </button>
    </>
  );
}
