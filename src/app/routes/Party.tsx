/** Hard Hat Party: setup, same-screen play and online rooms. */
import { useEffect, useState, type FormEvent } from "react";
import { Link, Navigate, Route, Routes, useLocation, useNavigate, useParams } from "react-router-dom";
import { MAX_PLAYERS, type PartySettings } from "../../engine/party.ts";
import { Icon } from "../components/Icon.tsx";
import { Seg } from "../components/Seg.tsx";
import { TopicPicker, resolveTopics } from "../components/TopicPicker.tsx";
import { BACKEND_ENABLED } from "../lib/config.ts";
import { topicsWithContent } from "../lib/content.ts";
import { PartyController, type Snapshot } from "../party/controller.ts";
import { PartyGame, useController } from "../party/PartyGame.tsx";
import { ROOM_ALPHABET, ROOM_CODE_RE, newRoomCode, openRealtimeRoom } from "../party/realtimeTransport.ts";
import { contentSource } from "../party/source.ts";
import { useSettings } from "../state/settings.ts";

export function Party() {
  return (
    <Routes>
      <Route index element={<PartySetup />} />
      <Route path="local" element={<LocalParty />} />
      <Route path="room/:code" element={<OnlineRoom />} />
      <Route path="*" element={<Navigate to="/party" replace />} />
    </Routes>
  );
}

const cleanName = (s: string) => s.replace(/[^\p{L}\p{N} ._'-]/gu, "").slice(0, 20);

function useGameSettings(): Partial<PartySettings> | null {
  const sel = useSettings((s) => s.partyTopics);
  const lives = useSettings((s) => s.partyLives);
  const turnSeconds = useSettings((s) => s.partyTurnSeconds);
  const avail = topicsWithContent();
  const topics = resolveTopics(sel, avail);
  if (!topics.length) return null;
  return { lives, turnSeconds, topics: topics.length === avail.length ? [] : topics };
}

function PartySetup() {
  const st = useSettings();
  const navigate = useNavigate();
  const settings = useGameSettings();
  const [names, setNames] = useState<string[]>(() => [st.playerName || "Player 1", "Player 2"]);
  const [code, setCode] = useState("");
  const [codeErr, setCodeErr] = useState("");

  const startLocal = (e: FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    const list = names.map((n, i) => cleanName(n).trim() || `Player ${i + 1}`);
    navigate("/party/local", { state: { names: list, settings } });
  };
  const create = () => {
    if (!settings) return;
    navigate(`/party/room/${newRoomCode()}`, { state: { create: settings } });
  };
  const join = (e: FormEvent) => {
    e.preventDefault();
    const c = code.trim().toUpperCase();
    if (!ROOM_CODE_RE.test(c)) return setCodeErr("Room codes are 4 letters, like KTRB.");
    navigate(`/party/room/${c}`);
  };

  return (
    <div className="stack party-setup">
      <header className="stack-sm">
        <div className="kicker">
          <Icon name="hardhat" size={18} /> Hard Hat Party
        </div>
        <h1>Last engineer standing</h1>
        <p className="muted measure">
          Everyone gets the same prompt and takes turns naming a valid answer nobody has said yet. Run out of time and you lose a hard hat; lose them all
          and you’re out. Repeats and wrong answers don’t count, so keep trying until the clock runs out.
        </p>
      </header>

      <section className="card stack" aria-labelledby="ps-settings">
        <h2 id="ps-settings">Game settings</h2>
        <TopicPicker value={st.partyTopics} onChange={(partyTopics) => st.set({ partyTopics })} available={topicsWithContent()} label="Party topics" />
        <div className="setting-row">
          <Seg<string>
            label="Hard hats each"
            value={String(st.partyLives)}
            options={[
              ["1", "1"],
              ["2", "2"],
              ["3", "3"],
              ["4", "4"],
              ["5", "5"],
            ]}
            onChange={(v) => st.set({ partyLives: Number(v) })}
          />
          <Seg<string>
            label="Seconds per turn"
            value={String(st.partyTurnSeconds)}
            options={[
              ["15", "15"],
              ["25", "25"],
              ["40", "40"],
            ]}
            onChange={(v) => st.set({ partyTurnSeconds: Number(v) })}
          />
        </div>
        {!settings && <p className="feedback show">Pick at least one topic.</p>}
      </section>

      <div className="party-modes">
        <section className="card stack" aria-labelledby="ps-local">
          <h2 id="ps-local">
            <Icon name="phone" size={22} /> Same screen
          </h2>
          <p className="small muted">One device, passed around or on the big screen. 2–{MAX_PLAYERS} players.</p>
          <form className="stack-sm" onSubmit={startLocal}>
            <ol className="name-list">
              {names.map((n, i) => (
                <li key={i} className="row">
                  <label className="sr-only" htmlFor={`pn-${i}`}>
                    Player {i + 1} name
                  </label>
                  <input
                    id={`pn-${i}`}
                    className="input"
                    value={n}
                    maxLength={20}
                    onChange={(e) => setNames(names.map((x, j) => (j === i ? cleanName(e.target.value) : x)))}
                    onFocus={(e) => e.target.select()}
                  />
                  {names.length > 2 && (
                    <button type="button" className="btn btn-ghost btn-sm" aria-label={`Remove ${n || `player ${i + 1}`}`} onClick={() => setNames(names.filter((_, j) => j !== i))}>
                      <Icon name="x" size={18} />
                    </button>
                  )}
                </li>
              ))}
            </ol>
            <div className="row">
              {names.length < MAX_PLAYERS && (
                <button type="button" className="btn btn-sm" onClick={() => setNames([...names, `Player ${names.length + 1}`])}>
                  Add player
                </button>
              )}
              <button type="submit" className="btn btn-primary grow" disabled={!settings}>
                Start the party
              </button>
            </div>
          </form>
        </section>

        <section className="card stack" aria-labelledby="ps-online">
          <h2 id="ps-online">
            <Icon name="wifi" size={22} /> Online room
          </h2>
          {BACKEND_ENABLED ? (
            <>
              <p className="small muted">Everyone plays on their own phone or laptop. Share a 4-letter code.</p>
              <label className="stack-xs">
                <span className="legend">Your name</span>
                <input
                  className="input"
                  value={st.playerName}
                  maxLength={20}
                  autoComplete="nickname"
                  onChange={(e) => st.set({ playerName: cleanName(e.target.value) })}
                  placeholder="Shown to the room"
                />
              </label>
              <button className="btn btn-primary" onClick={create} disabled={!settings || !st.playerName.trim()}>
                Create a room
              </button>
              <div className="or" aria-hidden="true">
                or
              </div>
              <form className="row" onSubmit={join}>
                <label className="grow">
                  <span className="legend">Join with a code</span>
                  <input
                    className="input mono room-input"
                    value={code}
                    onChange={(e) => {
                      setCodeErr("");
                      setCode(e.target.value.toUpperCase().replace(/[^A-Z]/g, "").slice(0, 4));
                    }}
                    placeholder={ROOM_ALPHABET.slice(9, 13)}
                    autoCapitalize="characters"
                    autoComplete="off"
                    spellCheck={false}
                    aria-describedby="code-err"
                  />
                </label>
                <button className="btn" disabled={!st.playerName.trim() || code.length !== 4}>
                  Join
                </button>
              </form>
              <p id="code-err" className="small" role="alert">
                {codeErr || (!st.playerName.trim() ? "Enter your name to create or join a room." : "")}
              </p>
            </>
          ) : (
            <p className="small muted">Online rooms need the Civillion server, which isn’t set up for this copy of the app. Same-screen parties work offline.</p>
          )}
        </section>
      </div>
    </div>
  );
}

function LocalParty() {
  const loc = useLocation();
  const navigate = useNavigate();
  const init = loc.state as { names?: string[]; settings?: Partial<PartySettings> } | null;
  const [ctrl] = useState(() =>
    init?.names && init.names.length >= 2 ? PartyController.local(init.names, init.settings ?? {}, { source: contentSource() }) : null,
  );
  useEffect(() => {
    if (ctrl?.state?.phase === "lobby") ctrl.start();
  }, [ctrl]);
  if (!ctrl) return <Navigate to="/party" replace />;
  return <PartyGame ctrl={ctrl} onLeave={() => navigate("/party")} />;
}

const snapKey = (code: string) => `civillion:party:${code}`;
function readSnap(code: string): Snapshot | undefined {
  try {
    const s = JSON.parse(sessionStorage.getItem(snapKey(code)) ?? "null") as Snapshot | null;
    return s?.me?.id ? s : undefined;
  } catch {
    return undefined;
  }
}
const saveSnap = (code: string) => (snap: Snapshot) => {
  try {
    sessionStorage.setItem(snapKey(code), JSON.stringify(snap));
  } catch {
    /* storage full or blocked: resume just won't work */
  }
};

function OnlineRoom() {
  const { code: raw = "" } = useParams();
  const code = raw.toUpperCase();
  const loc = useLocation();
  const navigate = useNavigate();
  const playerName = useSettings((s) => s.playerName);
  const setSettings = useSettings((s) => s.set);
  const create = (loc.state as { create?: Partial<PartySettings> } | null)?.create;
  const [snap] = useState(() => readSnap(code));
  const name = snap?.me.name ?? playerName.trim();
  const [nameDraft, setNameDraft] = useState("");
  const [result, setResult] = useState<{ code: string; ctrl?: PartyController; error?: string } | null>(null);

  useEffect(() => {
    if (!BACKEND_ENABLED || !ROOM_CODE_RE.test(code) || !name) return;
    let cancelled = false;
    let ctrl: PartyController | undefined;
    void (async () => {
      const resume = readSnap(code);
      const me = resume?.me ?? { id: crypto.randomUUID(), name };
      const room = await openRealtimeRoom(code, me.id);
      if (cancelled) return room.close();
      const opts = { source: contentSource(), save: saveSnap(code) };
      if (create && !resume) {
        if ([...room.initial.keys()].some((k) => k !== me.id)) {
          // code already in use: pick another
          room.close();
          navigate(`/party/room/${newRoomCode()}`, { replace: true, state: { create } });
          return;
        }
        ctrl = PartyController.host(room, me, create, opts);
      } else ctrl = PartyController.join(room, me, opts, resume);
      setResult({ code, ctrl });
    })().catch((e: unknown) => !cancelled && setResult({ code, error: e instanceof Error ? e.message : String(e) }));
    return () => {
      cancelled = true;
      ctrl?.close();
    };
  }, [code, name, create, navigate]);

  const leave = () => {
    const ctrl = result?.code === code ? result.ctrl : undefined;
    ctrl?.leave();
    sessionStorage.removeItem(snapKey(code));
    navigate("/party");
  };

  if (!BACKEND_ENABLED) return <Navigate to="/party" replace />;
  if (!ROOM_CODE_RE.test(code))
    return (
      <div className="card center stack narrow">
        <h1>That isn’t a room code</h1>
        <p className="muted">Room codes are 4 letters, like KTRB.</p>
        <Link className="btn btn-primary" to="/party">
          Back to party setup
        </Link>
      </div>
    );
  if (!name)
    return (
      <form
        className="card stack narrow"
        onSubmit={(e) => {
          e.preventDefault();
          if (cleanName(nameDraft).trim()) setSettings({ playerName: cleanName(nameDraft).trim() });
        }}
      >
        <div className="kicker">Joining room {code}</div>
        <h1>What should we call you?</h1>
        <label>
          <span className="legend">Your name</span>
          <input className="input" value={nameDraft} maxLength={20} autoFocus autoComplete="nickname" onChange={(e) => setNameDraft(cleanName(e.target.value))} />
        </label>
        <button className="btn btn-primary" disabled={!nameDraft.trim()}>
          Join the party
        </button>
      </form>
    );
  const mine = result?.code === code ? result : null;
  if (mine?.error)
    return (
      <div className="card center stack narrow" role="alert">
        <h1>Couldn’t join the party</h1>
        <p className="muted">{mine.error}</p>
        <button className="btn btn-primary" onClick={() => location.reload()}>
          Try again
        </button>
      </div>
    );
  if (!mine?.ctrl) return <Connecting code={code} />;
  return <RoomView ctrl={mine.ctrl} code={code} onLeave={leave} />;
}

function Connecting({ code }: { code: string }) {
  return (
    <div className="card center stack narrow" role="status">
      <div className="kicker">Room {code}</div>
      <h1>Connecting…</h1>
    </div>
  );
}

/** Waits for the host's first state; says so if nobody answers. */
function RoomView({ ctrl, code, onLeave }: { ctrl: PartyController; code: string; onLeave: () => void }) {
  const s = useController(ctrl);
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    ctrl.startTimer();
    const t = setTimeout(() => setSlow(true), 8000);
    return () => {
      clearTimeout(t);
      ctrl.stopTimer();
    };
  }, [ctrl]);
  if (!s || ctrl.connection === "connecting")
    return (
      <div className="card center stack narrow" role="status">
        <div className="kicker">Room {code}</div>
        <h1>{slow ? "No party here yet" : "Finding the party…"}</h1>
        {slow && <p className="muted">Nobody is hosting room {code} right now. Check the code, or ask the host to open the room. We’ll keep looking.</p>}
        <button className="btn btn-ghost" onClick={onLeave}>
          Back to party setup
        </button>
      </div>
    );
  return <PartyGame ctrl={ctrl} code={code} onLeave={onLeave} />;
}
