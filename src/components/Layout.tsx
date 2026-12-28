import { Link, NavLink, Outlet, useFetcher, useLoaderData } from "react-router";

const YEAR = new Date().getFullYear();
const STORAGE_KEY = "semin-log-theme";

type Theme = "light" | "dark";

const applyTheme = (theme: Theme): Theme => {
  document.documentElement.classList.toggle("dark", theme === "dark");
  return theme;
};

const readTheme = (): Theme => {
  try {
    return localStorage.getItem(STORAGE_KEY) === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
};

export const loader = () => ({ theme: applyTheme(readTheme()) });

export const action = () => {
  const next: Theme = readTheme() === "dark" ? "light" : "dark";
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // 저장소를 사용할 수 없는 환경에서는 무시한다.
  }
  return { theme: applyTheme(next) };
};

const Layout = () => {
  const { theme } = useLoaderData<typeof loader>();
  const fetcher = useFetcher();
  const isDark = theme === "dark";

  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <header className="sticky top-0 z-20 border-b border-line bg-paper/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-5 sm:px-6">
          <Link to="/" className="group flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-sm font-bold text-white dark:text-[#0f1c1a]">
              s
            </span>
            <span className="text-base font-bold tracking-tight">
              semin<span className="text-accent">.log</span>
            </span>
          </Link>

          <nav className="flex items-center gap-5 sm:gap-7">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `text-sm transition-colors ${
                  isActive
                    ? "font-semibold text-accent"
                    : "text-muted hover:text-ink"
                }`
              }
            >
              글
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `text-sm transition-colors ${
                  isActive
                    ? "font-semibold text-accent"
                    : "text-muted hover:text-ink"
                }`
              }
            >
              소개
            </NavLink>
            <fetcher.Form method="post" action="/">
              <button
                type="submit"
                aria-label={isDark ? "라이트 모드로 전환" : "다크 모드로 전환"}
                title={isDark ? "라이트 모드" : "다크 모드"}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-muted transition-colors hover:border-accent hover:text-accent"
              >
                {isDark ? (
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-[18px] w-[18px]"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                  </svg>
                ) : (
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-[18px] w-[18px]"
                    aria-hidden="true"
                  >
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                  </svg>
                )}
              </button>
            </fetcher.Form>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="mt-20 border-t border-line">
        <div className="mx-auto flex max-w-3xl flex-col gap-2 px-5 py-8 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>© {YEAR} semin.log · 생각을 기록합니다.</p>
          <p>React · TypeScript · Vite</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;

export const HydrateFallback = () => (
  <div className="flex min-h-screen items-center justify-center bg-paper text-ink">
    <div role="status" className="flex items-center gap-3 text-sm text-muted">
      <span className="h-4 w-4 animate-spin rounded-full border-2 border-line border-t-accent" />
      불러오는 중...
    </div>
  </div>
);
