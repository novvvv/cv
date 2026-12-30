/* topbar 우측 링크 묶음 — GitHub · doildev · Tistory (외부, 아이콘). */
export default function SiteLinks() {
  return (
    <nav className="site-links" aria-label="Links">
      <a
        className="icon-link"
        href="https://github.com/novvvv"
        target="_blank"
        rel="noopener"
        aria-label="GitHub"
        title="GitHub"
      >
        <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">
          <path
            fill="currentColor"
            d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z"
          />
        </svg>
      </a>
      <a
        className="icon-link"
        href="https://doildev.com/"
        target="_blank"
        rel="noopener"
        aria-label="Tech blog (doildev)"
        title="Tech blog — doildev.com"
      >
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeWidth="2.2">
            <circle cx="12" cy="12" r="9.5" />
            <path d="M2.5 12h19M12 2.5a14.5 14.5 0 0 1 0 19M12 2.5a14.5 14.5 0 0 0 0 19" />
          </g>
        </svg>
      </a>
      <a
        className="icon-link"
        href="https://novlog.tistory.com/"
        target="_blank"
        rel="noopener"
        aria-label="Tech blog (Tistory)"
        title="Tech blog — nov.Zip (Tistory)"
      >
        {/* 티스토리 로고의 점 다섯 개로 된 T */}
        <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
          <g fill="currentColor">
            <circle cx="4" cy="4" r="3.3" />
            <circle cx="12" cy="4" r="3.3" />
            <circle cx="20" cy="4" r="3.3" />
            <circle cx="12" cy="12" r="3.3" />
            <circle cx="12" cy="20" r="3.3" />
          </g>
        </svg>
      </a>
    </nav>
  );
}
