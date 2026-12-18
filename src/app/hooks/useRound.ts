import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { PROMPTS_PER_ROUND, SECONDS_PER_PROMPT, pointsFor } from "../../engine/scoring.ts";
import type { Tier } from "../../engine/types.ts";
import type { GuessResult, RevealPrompt, RoundBackend, RoundPrompt } from "../lib/round.ts";
import { playTier, playTimeUp, playWrong } from "../lib/sound.ts";
import { revealMs } from "../lib/buildTiming.ts";
import { useReducedMotion } from "./useMotion.ts";

export interface Outcome {
  typed: string | null;
  name: string | null;
  tier: Tier | null;
  judged?: boolean;
}

export type RoundStatus = "loading" | "error" | "playing" | "revealing" | "finishing" | "done";
export interface Feedback {
  kind: "none" | "vague" | "duplicate" | "empty" | "error";
  text: string;
  /** Changes on every feedback so the same message re-announces and re-animates. */
  n: number;
}

const MESSAGES: Record<Feedback["kind"], string> = {
  none: "Not on our list. Keep trying.",
  vague: "Too vague. Be more specific.",
  duplicate: "Already used. Try another.",
  empty: "Type an answer first.",
  error: "Couldn't check that answer. Try again.",
};

export function useRound(
  load: () => Promise<RoundBackend>,
  onFinish: (outcomes: Outcome[], prompts: RoundPrompt[], reveal: RevealPrompt[], backend: RoundBackend) => void,
) {
  const reduced = useReducedMotion();
  const [status, setStatus] = useState<RoundStatus>("loading");
  const [error, setError] = useState<string>("");
  const [prompts, setPrompts] = useState<RoundPrompt[]>([]);
  const [idx, setIdx] = useState(0);
  const [deadline, setDeadline] = useState(0);
  const [outcomes, setOutcomes] = useState<(Outcome | undefined)[]>([]);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [busy, setBusy] = useState(false);
  const backend = useRef<RoundBackend | null>(null);
  const advanceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const finished = useRef(false);
  const finishRef = useRef<() => Promise<void>>(async () => {});
  const fbN = useRef(0);
  const advancing = useRef(false);
  const st = useRef({ status, idx, deadline, outcomes, prompts });
  const onFinishRef = useRef(onFinish);
  useLayoutEffect(() => {
    st.current = { status, idx, deadline, outcomes, prompts };
    onFinishRef.current = onFinish;
  });

  const openPrompt = useCallback(async (i: number) => {
    setIdx(i);
    setFeedback(null);
    let ms = SECONDS_PER_PROMPT * 1000;
    try {
      const left = await backend.current!.open(i);
      // The server's clock wins (e.g. after a reload mid-prompt); 0 means it already timed out.
      if (typeof left === "number") ms = Math.max(0, Math.min(ms, left));
    } catch {
      /* the server stamps its own clock on the next guess; a failed open only costs grace time */
    }
    setDeadline(Date.now() + ms);
    setStatus("playing");
    advancing.current = false;
  }, []);

  // Start
  useEffect(() => {
    let alive = true;
    finished.current = false;
    (async () => {
      try {
        const b = await load();
        if (!alive) return;
        backend.current = b;
        const { prompts: ps, resume } = await b.start();
        if (!alive) return;
        const outs: (Outcome | undefined)[] = Array(ps.length).fill(undefined);
        resume?.settled.forEach((o, i) => (outs[i] = o));
        setPrompts(ps);
        setOutcomes(outs);
        st.current = { ...st.current, prompts: ps, outcomes: outs };
        const at = resume?.index ?? 0;
        if (at >= ps.length) await finishRef.current();
        else await openPrompt(at);
      } catch (e) {
        if (!alive) return;
        setError((e as Error).message || "Couldn't start the round.");
        setStatus("error");
      }
    })();
    return () => {
      alive = false;
      if (advanceTimer.current) clearTimeout(advanceTimer.current);
    };
  }, [load, openPrompt]);

  const finish = useCallback(async () => {
    if (finished.current) return;
    finished.current = true;
    setStatus("finishing");
    try {
      const reveal = await backend.current!.finish();
      const outs = st.current.outcomes.map((o) => o ?? { typed: null, name: null, tier: null });
      setStatus("done");
      onFinishRef.current(outs, st.current.prompts, reveal, backend.current!);
    } catch (e) {
      finished.current = false;
      setError((e as Error).message || "Couldn't finish the round.");
      setStatus("error");
    }
  }, []);

  useLayoutEffect(() => {
    finishRef.current = finish;
  }, [finish]);

  const next = useCallback(() => {
    if (advanceTimer.current) clearTimeout(advanceTimer.current);
    advanceTimer.current = null;
    const { idx: i, prompts: ps, status: s } = st.current;
    // The auto-advance timer and a Next click can land together while the next prompt is still
    // opening (status is still "revealing" then); the second call must not skip a prompt.
    if (s !== "revealing" || advancing.current) return;
    advancing.current = true;
    if (i + 1 < ps.length) void openPrompt(i + 1);
    else void finish();
  }, [openPrompt, finish]);

  const settle = useCallback(
    (i: number, o: Outcome) => {
      setOutcomes((prev) => {
        const n = prev.slice();
        n[i] = o;
        st.current.outcomes = n;
        return n;
      });
      setStatus("revealing");
      st.current.status = "revealing";
      // A rarer answer builds longer; the reveal stays up until its floors have landed.
      advanceTimer.current = setTimeout(next, revealMs(o.tier, reduced));
    },
    [next, reduced],
  );

  // Time running out
  useEffect(() => {
    if (status !== "playing") return;
    const id = setInterval(() => {
      const { status: s, deadline: d, idx: i } = st.current;
      if (s === "playing" && Date.now() >= d) {
        playTimeUp();
        void backend.current?.miss(i).catch(() => {});
        settle(i, { typed: null, name: null, tier: null });
      }
    }, 100);
    return () => clearInterval(id);
  }, [status, settle]);

  const submit = useCallback(
    async (text: string): Promise<GuessResult | null> => {
      const { status: s, idx: i, deadline: d } = st.current;
      if (s !== "playing" || busy) return null;
      if (!text.trim()) {
        setFeedback({ kind: "empty", text: MESSAGES.empty, n: ++fbN.current });
        return null;
      }
      if (Date.now() > d) return null;
      setBusy(true);
      try {
        const r = await backend.current!.guess(i, text);
        if (st.current.status !== "playing" || st.current.idx !== i) return r;
        if (r.kind === "match") {
          playTier(r.tier);
          settle(i, { typed: text.trim(), name: r.name, tier: r.tier, ...(r.judged ? { judged: true } : {}) });
        } else if (r.kind === "closed") {
          settle(i, { typed: null, name: null, tier: null });
        } else {
          playWrong();
          setFeedback({ kind: r.kind, text: MESSAGES[r.kind], n: ++fbN.current });
        }
        return r;
      } catch {
        setFeedback({ kind: "error", text: MESSAGES.error, n: ++fbN.current });
        return null;
      } finally {
        setBusy(false);
      }
    },
    [busy, settle],
  );

  const skip = useCallback(() => {
    const { status: s, idx: i } = st.current;
    if (s !== "playing") return;
    void backend.current?.miss(i).catch(() => {});
    settle(i, { typed: null, name: null, tier: null });
  }, [settle]);

  const points = outcomes.reduce((n, o) => n + pointsFor(o?.tier ?? null), 0);
  return {
    status,
    error,
    prompts,
    idx,
    deadline,
    outcomes,
    feedback,
    busy,
    points,
    submit,
    skip,
    next,
    total: prompts.length || PROMPTS_PER_ROUND,
  };
}
