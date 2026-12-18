import { Suspense, lazy, useEffect } from "react";
import { BrowserRouter, Link, MemoryRouter, NavLink, Outlet, Route, Routes, useLocation } from "react-router-dom";
import { Icon, Logo } from "./components/Icon.tsx";
import { useMediaQuery } from "./hooks/useMediaQuery.ts";
import { Home } from "./routes/Home.tsx";
import { NotFound } from "./routes/Placeholder.tsx";

// Home ships in the first bundle; every other screen loads on demand (and is precached by the service worker).
const play = () => import("./routes/Play.tsx");
const PlayDaily = lazy(() => play().then((m) => ({ default: m.PlayDaily })));
const PlayPractice = lazy(() => play().then((m) => ({ default: m.PlayPractice })));
const PlayFe = lazy(() => play().then((m) => ({ default: m.PlayFe })));
const Results = lazy(() => import("./routes/Results.tsx").then((m) => ({ default: m.Results })));
const Stats = lazy(() => import("./routes/Stats.tsx").then((m) => ({ default: m.Stats })));
const HowTo = lazy(() => import("./routes/HowTo.tsx").then((m) => ({ default: m.HowTo })));
const Settings = lazy(() => import("./routes/Settings.tsx").then((m) => ({ default: m.Settings })));
const Leaderboards = lazy(() => import("./routes/Leaderboards.tsx").then((m) => ({ default: m.Leaderboards })));
const Account = lazy(() => import("./routes/Account.tsx").then((m) => ({ default: m.Account })));
const Party = lazy(() => import("./routes/Party.tsx").then((m) => ({ default: m.Party })));
const Kit = lazy(() => import("./routes/Kit.tsx").then((m) => ({ default: m.Kit })));
import { DEMO } from "./lib/config.ts";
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
    const bg = getComputedStyle(el).getPropertyValue("--bg").trim();
    if (bg) document.querySelector('meta[name="theme-color"]')?.setAttribute("content", bg);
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
  const staged = ["/stats", "/settings", "/account", "/leaderboards", "/how-to-play"].includes(pathname);
  const fullBleed = playing || staged || pathname === "/" || pathname.startsWith("/results/");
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
      <main id="main" tabIndex={-1} className={playing ? "main-play" : fullBleed ? "main-bleed" : "wrap"}>
        <Suspense
          fallback={
            playing ? (
              <div className="boot-stage boot-stage-on" aria-hidden="true">
                <div className="boot-scene" />
              </div>
            ) : (
              <p className="route-loading" role="status" aria-live="polite" />
            )
          }
        >
          <Outlet />
        </Suspense>
      </main>
    </div>
  );
}

// The demo runs inside a sandboxed frame whose address bar the app can't own.
const Router = DEMO ? MemoryRouter : BrowserRouter;

export function App() {
  return (
    <Router>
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
          <Route path="kit" element={<Kit />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Router>
  );
}
