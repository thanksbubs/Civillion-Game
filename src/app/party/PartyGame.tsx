/**
 * Hard Hat Party screens (lobby, turn, lost hard hat, game over), shared by same-screen and online play.
 * All game logic lives in PartyController; this only renders it and turns typed answers into answer indexes.
 */
import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { leftovers, match, type CompiledAnswer, type CompiledPrompt } from "../../engine/match.ts";
import { alivePlayers, isAlive, playerById, saidSet, type PartyPlayer, type PartyState } from "../../engine/party.ts";
import { feetFor, pointsFor } from "../../engine/scoring.ts";
import { FLOOR_FT } from "../components/Scene.tsx";
import { topicInfo } from "../../engine/topics.ts";
import type { Prompt } from "../../engine/types.ts";
import { Icon } from "../components/Icon.tsx";
import { PartySkyline } from "../components/PartySkyline.tsx";
import { TierBadge } from "../components/TierBadge.tsx";
import { Timer } from "../components/Timer.tsx";
import { useNow } from "../hooks/useNow.ts";
import { compiled, loadPrompts } from "../lib/content.ts";
import { playBuild, playLoseLife, playTick, playTier, playToppingOut } from "../lib/sound.ts";
import type { PartyController } from "./controller.ts";

const FEEDBACK = {
  none: "Not on our list. Keep trying.",
  vague: "Too vague. Be more specific.",
  duplicate: "Already said. Try another.",
} as const;

export function useController(ctrl: PartyController): PartyState | null {
  useSyncExternalStore(
    (l) => ctrl.subscribe(l),
    () => ctrl.rev,
  );
  return ctrl.state;
}

/** The current prompt with its answers (party prompts come from public practice bundles). */
function usePrompt(id: string | null): { prompt: Prompt; cp: CompiledPrompt } | null {
  const [loaded, setLoaded] = useState<{ id: string; prompt: Prompt; cp: CompiledPrompt } | null>(null);
  useEffect(() => {
    if (!id) return;
    let live = true;
    void loadPrompts([id]).then(([p]) => live && p && setLoaded({ id, prompt: p, cp: compiled(p) }));
    return () => {
      live = false;
    };
  }, [id]);
  return loaded && loaded.id === id ? loaded : null;
}

const Hats = ({ p, max }: { p: PartyPlayer; max: number }) => (
  <span className="hats" role="img" aria-label={`${p.lives} of ${max} hard hats`}>
    {Array.from({ length: max }, (_, i) => (
      <span key={i} className="hat-slot" data-testid="hat" data-on={i < p.lives || undefined}>
        <Icon name="hardhat" size={18} className={i < p.lives ? "hat on" : "hat off"} />
      </span>
    ))}
  </span>
);

function Seats({ ctrl, s }: { ctrl: PartyController; s: PartyState }) {
  const present = ctrl.mode === "online" ? ctrl.presentIds() : null;
  return (
    <ul className="seats" aria-label="Players">
      {s.players.map((p) => {
        const turn = s.phase === "turn" && s.turnPlayerId === p.id;
        const out = !isAlive(p);
        return (
          <li
            key={p.id}
            className={`seat ${turn ? "turn" : ""} ${out ? "out" : ""}`}
            aria-current={turn ? "true" : undefined}
            data-testid="seat"
            data-turn={turn || undefined}
            data-out={out || undefined}
          >
            <span className="seat-name" data-testid="seat-name">
              {p.name}
              {ctrl.me?.id === p.id && <span className="badge">You</span>}
              {ctrl.mode === "online" && s.hostId === p.id && <span className="muted small"> · host</span>}
            </span>
            <span className="seat-meta">
              {p.left ? (
                <span className="small muted">left</span>
              ) : out ? (
                <span className="small muted">out</span>
              ) : (
                <Hats p={p} max={s.settings.lives} />
              )}
              {present && !p.left && !present.has(p.id) && <span className="small muted"> · reconnecting</span>}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

function AnswerList({ items, title, id }: { items: CompiledAnswer[]; title: string; id: string }) {
  return (
    <section className="left-list" aria-labelledby={id} data-testid={id}>
      <h3 id={id} className="kicker">
        {title}
      </h3>
      {items.length ? (
        <ol>
          {items.map((a) => (
            <li key={a.i} data-testid="left-answer">
              <span data-testid="answer-name">{a.name}</span>
              <TierBadge tier={a.tier} showPoints={false} />
            </li>
          ))}
        </ol>
      ) : (
        <p className="small muted">Nothing left: every answer was said.</p>
      )}
    </section>
  );
}

function Leftovers({ cp, s }: { cp: CompiledPrompt | null; s: PartyState }) {
  if (!cp) return <p className="muted">Loading answers…</p>;
  const { rare, common, total } = leftovers(cp, saidSet(s), 5);
  return (
    <div className="stack">
      <p className="small muted">
        {s.said.length} said · {total} still out there
      </p>
      <div className="left-grid">
        <AnswerList items={rare} title="Rarest still out there" id="left-rare" />
        <AnswerList items={common} title="Most common left" id="left-common" />
      </div>
    </div>
  );
}

function Lobby({
  ctrl,
  s,
  code,
  onLeave,
}: {
  ctrl: PartyController;
  s: PartyState;
  code?: string;
  onLeave: () => void;
}) {
  const link = code ? `${location.origin}/party/room/${code}` : "";
  const [copied, setCopied] = useState(false);
  const topics = s.settings.topics.length ? s.settings.topics.map((t) => topicInfo(t).short).join(", ") : "All topics";
  return (
    <div className="card stack party-lobby">
      <div className="kicker">Hard Hat Party · lobby</div>
      {code && (
        <div className="room-code-box">
          <span className="small muted">Room code</span>
          <span
            className="room-code display"
            data-testid="room-code"
            aria-label={`Room code ${code.split("").join(" ")}`}
          >
            {code}
          </span>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => void navigator.clipboard?.writeText(link).then(() => setCopied(true))}
          >
            {copied ? "Link copied" : "Copy invite link"}
          </button>
        </div>
      )}
      <Seats ctrl={ctrl} s={s} />
      <p className="small muted">
        {s.settings.lives} hard hats each · {s.settings.turnSeconds} s per turn · {topics}
      </p>
      <div className="row">
        {ctrl.isHost ? (
          <button className="btn btn-primary" disabled={s.players.length < 2} onClick={() => ctrl.start()}>
            {s.players.length < 2 ? "Waiting for players…" : `Start with ${s.players.length} players`}
          </button>
        ) : (
          <p className="muted" role="status">
            {ctrl.inGame ? "Waiting for the host to start…" : "The room is full."}
          </p>
        )}
        <button className="btn btn-ghost" onClick={onLeave}>
          Leave
        </button>
      </div>
    </div>
  );
}

function Turn({
  ctrl,
  s,
  cp,
  prompt,
}: {
  ctrl: PartyController;
  s: PartyState;
  cp: CompiledPrompt | null;
  prompt: Prompt | null;
}) {
  const now = useNow(100);
  const roomNow = now + ctrl.clockOffset;
  const [text, setText] = useState("");
  const [fb, setFb] = useState<{ text: string; n: number } | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const turnPlayer = playerById(s, s.turnPlayerId);
  const mine = ctrl.isMyTurn;
  const turnKey = `${s.promptNo}:${s.turnPlayerId}:${s.said.length}`;
  const [shownKey, setShownKey] = useState(turnKey);
  if (shownKey !== turnKey) {
    setShownKey(turnKey);
    setText("");
    setFb(null);
  }
  useEffect(() => {
    if (mine) input.current?.focus();
  }, [mine, turnKey]);
  // Every screen in the room hears an accepted answer: its tier, then the floors going on that player's tower.
  const saidN = s.said.length;
  const lastIdx = s.said[saidN - 1]?.answerIdx;
  const heard = useRef(saidN);
  useEffect(() => {
    if (saidN <= heard.current) {
      heard.current = saidN;
      return;
    }
    heard.current = saidN;
    const a = lastIdx === undefined ? undefined : cp?.answers[lastIdx];
    if (!a) return;
    playTier(a.tier);
    playBuild(feetFor(pointsFor(a.tier)) / FLOOR_FT);
  }, [saidN, lastIdx, cp]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!cp || !text.trim()) return;
    const r = match(cp, text, saidSet(s));
    if (r.kind === "match") {
      ctrl.answer(r.answer.i, pointsFor(r.answer.tier));
      return;
    }
    if (r.kind === "empty") return;
    setFb((f) => ({ text: FEEDBACK[r.kind as keyof typeof FEEDBACK] ?? FEEDBACK.none, n: (f?.n ?? 0) + 1 }));
    playTick();
  };

  const said = cp ? s.said.map((x) => ({ ...x, a: cp.answers[x.answerIdx]! })).reverse() : [];
  return (
    <div className="party-play">
      <section className="card stack party-main" aria-labelledby="party-prompt">
        <p className="turn-banner" aria-live="polite" data-testid="turn-banner">
          {mine && ctrl.mode === "online" ? (
            <strong>Your turn</strong>
          ) : (
            <>
              <strong>{turnPlayer?.name}</strong>
              {ctrl.mode === "local" ? "’s turn" : " is answering…"}
            </>
          )}
        </p>
        <div className="spread">
          <div className="kicker">Prompt {s.promptNo}</div>
          {prompt && <span className="tag">{topicInfo(prompt.topic).name}</span>}
        </div>
        <h1 id="party-prompt" className="prompt-text">
          {prompt?.text ?? "Loading…"}
        </h1>
        <Timer deadline={s.turnEndsAt} total={s.settings.turnSeconds} now={roomNow} running={s.phase === "turn"} />
        {mine ? (
          <form className="answer-form" onSubmit={submit} autoComplete="off">
            <label htmlFor="party-answer" className="sr-only">
              {ctrl.mode === "local" ? `${turnPlayer?.name}’s answer` : "Your answer"}
            </label>
            <input
              id="party-answer"
              ref={input}
              className={`input ${fb ? "shake-" + (fb.n % 2) : ""}`}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Name one nobody has said…"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="go"
              maxLength={80}
              aria-describedby="party-feedback"
            />
            <button type="submit" className="btn btn-primary" disabled={!cp}>
              Submit
            </button>
          </form>
        ) : null}
        <p id="party-feedback" className={`feedback ${fb ? "show" : ""}`} aria-live="assertive" key={fb?.n ?? 0}>
          {fb?.text ?? ""}
        </p>
        {said.length > 0 && (
          <section aria-labelledby="said-h">
            <h2 id="said-h" className="kicker">
              Said so far ({said.length})
            </h2>
            <ul className="said-list" data-testid="said-list">
              {said.map(({ a, playerId }) => (
                <li key={a.i} data-testid="said">
                  <span data-testid="answer-name">{a.name}</span>
                  <span className="small muted">{playerById(s, playerId)?.name}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
        <p className="sr-only" aria-live="polite">
          {said[0] ? `${playerById(s, said[0].playerId)?.name} said ${said[0].a.name}.` : ""}
        </p>
      </section>
      <aside className="card stack party-side" aria-label="Hard hats">
        <Seats ctrl={ctrl} s={s} />
      </aside>
    </div>
  );
}

function LostLife({
  ctrl,
  s,
  cp,
  prompt,
}: {
  ctrl: PartyController;
  s: PartyState;
  cp: CompiledPrompt | null;
  prompt: Prompt | null;
}) {
  const now = useNow(100);
  const roomNow = now + ctrl.clockOffset;
  const loser = playerById(s, s.lastLoserId);
  const total = s.settings.interstitialSeconds * 1000;
  const left = Math.max(0, s.interstitialEndsAt - roomNow);
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    btn.current?.focus();
    playLoseLife();
  }, []);
  const voters = alivePlayers(s).filter((p) => p.id !== s.hostId);
  const iVoted = !!ctrl.me && s.ready.includes(ctrl.me.id);
  const canVote = ctrl.isHost || (!!ctrl.me && voters.some((p) => p.id === ctrl.me!.id));
  return (
    <section className="card stack lost-life" aria-labelledby="lost-h">
      <div className="lost-head">
        <Icon name="hardhat" size={40} className="hat off" />
        <h1 id="lost-h" aria-live="assertive">
          {loser?.name ?? "Someone"} {loser && loser.lives === 0 ? "is out" : "loses a hard hat"}
        </h1>
      </div>
      <p className="muted">
        Time ran out on “{prompt?.text ?? "…"}”.{" "}
        {loser && loser.lives > 0 ? `${loser.lives} ${loser.lives === 1 ? "hard hat" : "hard hats"} left.` : ""}
      </p>
      <div
        className="countdown"
        role="progressbar"
        aria-label="Next prompt in"
        aria-valuemin={0}
        aria-valuemax={s.settings.interstitialSeconds}
        aria-valuenow={Math.ceil(left / 1000)}
        aria-valuetext={`Next prompt in ${Math.ceil(left / 1000)} seconds`}
      >
        <span style={{ width: `${(left / total) * 100}%` }} />
      </div>
      <Leftovers cp={cp} s={s} />
      <div className="row">
        {canVote && (
          <button ref={btn} className="btn btn-primary" onClick={() => ctrl.skip()} disabled={iVoted}>
            {ctrl.isHost ? "Skip" : iVoted ? "Ready ✓" : "Skip"}
          </button>
        )}
        {ctrl.mode === "online" && voters.length > 0 && (
          <span className="small muted" role="status">
            {s.ready.length} of {voters.length} ready{ctrl.isHost ? " · your Skip moves everyone on" : ""}
          </span>
        )}
      </div>
      <Seats ctrl={ctrl} s={s} />
    </section>
  );
}

function GameOver({
  ctrl,
  s,
  cp,
  prompt,
  onLeave,
}: {
  ctrl: PartyController;
  s: PartyState;
  cp: CompiledPrompt | null;
  prompt: Prompt | null;
  onLeave: () => void;
}) {
  const winner = playerById(s, s.winnerId);
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    btn.current?.focus();
    if (winner) playToppingOut();
    // once, when the game ends
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const youWon = ctrl.me && winner?.id === ctrl.me.id;
  return (
    <section className="card stack game-over" aria-labelledby="go-h">
      <div className="kicker">Game over</div>
      <h1 id="go-h" className="winner">
        {winner
          ? youWon
            ? "You’re the last engineer standing"
            : `${winner.name} is the last engineer standing`
          : "Nobody left standing"}
      </h1>
      {winner && (
        <p className="muted">
          Finished with {winner.lives} {winner.lives === 1 ? "hard hat" : "hard hats"} after {s.promptNo}{" "}
          {s.promptNo === 1 ? "prompt" : "prompts"}.
        </p>
      )}
      {prompt && (
        <p className="small muted">
          {playerById(s, s.lastLoserId) && `${playerById(s, s.lastLoserId)!.name} ran out of time on the last prompt: `}
          <strong>{prompt.text}</strong>
        </p>
      )}
      <Leftovers cp={cp} s={s} />
      <div className="row">
        {ctrl.isHost ? (
          <button
            ref={btn}
            className="btn btn-primary"
            onClick={() => ctrl.rematch()}
            disabled={s.players.filter((p) => !p.left).length < 2}
          >
            Rematch
          </button>
        ) : (
          <span className="muted" role="status">
            Waiting for the host to start a rematch…
          </span>
        )}
        <button className="btn btn-ghost" onClick={onLeave}>
          {ctrl.mode === "local" ? "New party" : "Leave room"}
        </button>
      </div>
      <Seats ctrl={ctrl} s={s} />
    </section>
  );
}

export function PartyGame({ ctrl, code, onLeave }: { ctrl: PartyController; code?: string; onLeave: () => void }) {
  const s = useController(ctrl);
  const loaded = usePrompt(s?.promptId ?? null);
  useEffect(() => {
    ctrl.startTimer();
    return () => ctrl.stopTimer();
  }, [ctrl]);
  const watching = useMemo(() => !!s && ctrl.mode === "online" && !ctrl.inGame && s.phase !== "lobby", [s, ctrl]);
  const now = useNow(250, s?.phase === "turn") + ctrl.clockOffset;
  if (!s) return null;
  // Tension for the stage: answers piling up on this prompt, and the clock running down on this turn.
  const left = s.phase === "turn" ? Math.max(0, s.turnEndsAt - now) / 1000 : s.settings.turnSeconds;
  const clock = s.phase === "turn" ? Math.min(1, Math.max(0, 1 - left / s.settings.turnSeconds)) : 0;
  const pressure = Math.min(1, Math.min(1, s.said.length / 12) * 0.5 + clock * clock * 0.5);
  const urgent = s.phase === "turn" && left > 0 && left <= 5;
  const prompt = loaded?.prompt ?? null;
  const cp = loaded?.cp ?? null;
  return (
    <div className="party stack">
      {watching && (
        <p className="card small" role="status">
          This game started before you arrived, so you’re watching.
        </p>
      )}
      {s.phase !== "lobby" && (
        <PartySkyline
          dusk={Math.min(1, s.promptNo / 8)}
          pressure={pressure}
          urgent={urgent}
          players={s.players
            .filter((p) => !p.left)
            .map((p) => ({
              id: p.id,
              name: p.name,
              points: p.points ?? 0,
              out: !isAlive(p),
              turn: s.phase === "turn" && s.turnPlayerId === p.id,
            }))}
        />
      )}
      {s.phase === "lobby" && <Lobby ctrl={ctrl} s={s} code={code} onLeave={onLeave} />}
      {s.phase === "turn" && <Turn ctrl={ctrl} s={s} cp={cp} prompt={prompt} />}
      {s.phase === "lostLife" && <LostLife key={`${s.promptNo}`} ctrl={ctrl} s={s} cp={cp} prompt={prompt} />}
      {s.phase === "gameOver" && <GameOver ctrl={ctrl} s={s} cp={cp} prompt={prompt} onLeave={onLeave} />}
      {s.phase !== "lobby" && s.phase !== "gameOver" && (
        <div className="row party-foot">
          {code && <span className="small muted">Room {code}</span>}
          <button className="link-btn small" onClick={onLeave}>
            Leave party
          </button>
        </div>
      )}
    </div>
  );
}
