import { useEffect } from "react";
import { BrowserRouter, Link, NavLink, Outlet, Route, Routes, useLocation } from "react-router-dom";
import { Icon, Logo } from "./components/Icon.tsx";
import { useMediaQuery } from "./hooks/useMediaQuery.ts";
import { HowTo } from "./routes/HowTo.tsx";
import { Home } from "./routes/Home.tsx";
import { Party } from "./routes/Party.tsx";
import { Account } from "./routes/Account.tsx";
import { Leaderboards } from "./routes/Leaderboards.tsx";
import { NotFound } from "./routes/Placeholder.tsx";
import { PlayDaily, PlayFe, PlayPractice } from "./routes/Play.tsx";
import { Results } from "./routes/Results.tsx";
import { Settings } from "./routes/Settings.tsx";
import { Stats } from "./routes/Stats.tsx";
import { startSync } from "./lib/sync.ts";
import { startAccountIfNeeded } from "./state/account.ts";
import { useSettings } from "./state/settings.ts";

function useAppearance() {
  const theme = useSettings((s) => s.theme);
  const motion = useSettings((s) => s.motion);
  const prefersDark = useMediaQuery("(prefers-color-scheme: dark)");
  const prefersReduce = useMediaQuery("(prefers-reduced-motion: reduce)");
  const dark = theme === "dark" || (theme === "system" && prefersDark);
  const reduce = motion === "reduce" || (motion === "system" && prefersReduce);
  useEffect(() => {
    const el = document.documentElement;
    el.dataset.theme = dark ? "dark" : "light";
    el.dataset.motion = reduce ? "reduce" : "full";
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#0e1722" : "#f3f0e8");
  }, [dark, reduce]);
}

const NAV = [
  { to: "/leaderboards", label: "Leaderboards", icon: "trophy" },
  { to: "/stats", label: "Stats", icon: "chart" },
  { to: "/how-to-play", label: "How to play", icon: "help" },
  { to: "/settings", label: "Settings", icon: "gear" },
  { to: "/account", label: "Account", icon: "user" },
] as const;

function Layout() {
  useAppearance();
  useEffect(() => {
    startSync();
    startAccountIfNeeded();
  }, []);
  const { pathname } = useLocation();
  const playing = /^\/(daily|practice|fe)$/.test(pathname);
  useEffect(() => {
    window.scrollTo(0, 0);
    if (!playing) document.getElementById("main")?.focus({ preventScroll: true });
  }, [pathname, playing]);
  return (
    <div className="app">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="wrap">
        <Link to="/" className="brand" aria-label="Civillion home">
          <Logo />
          <span className="brand-word">
            Civil<b>lion</b>
          </span>
        </Link>
        <nav aria-label="Main">
          <ul className="nav">
            {NAV.map((n) => (
              <li key={n.to}>
                <NavLink to={n.to} className="icon-btn" aria-label={n.label} title={n.label}>
                  <Icon name={n.icon} />
                  <span className="lbl">{n.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        </div>
      </header>
      <main id="main" tabIndex={-1} className={playing ? "wrap main-play" : "wrap"}>
        <Outlet />
      </main>
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="daily" element={<PlayDaily />} />
          <Route path="practice" element={<PlayPractice />} />
          <Route path="fe" element={<PlayFe />} />
          <Route path="results/:id" element={<Results />} />
          <Route path="stats" element={<Stats />} />
          <Route path="how-to-play" element={<HowTo />} />
          <Route path="settings" element={<Settings />} />
          <Route path="leaderboards" element={<Leaderboards />} />
          <Route path="account" element={<Account />} />
          <Route path="party/*" element={<Party />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
export default App;
