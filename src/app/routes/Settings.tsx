import { PageStage } from "../components/PageStage.tsx";
import { useSettings, type MotionPref, type ThemePref } from "../state/settings.ts";
import { playTier } from "../lib/sound.ts";
import { pushDisplayName } from "../lib/sync.ts";
import { Seg } from "../components/Seg.tsx";

export function Settings() {
  const s = useSettings();
  return (
    <PageStage title="Settings" narrow>
      <div className="stack">
        <div className="card stack">
          <Seg<ThemePref>
            label="Theme"
            value={s.theme}
            options={[
              ["dark", "Dark"],
              ["light", "Light"],
              ["system", "Match device"],
            ]}
            onChange={(theme) => s.set({ theme })}
          />
          <Seg<MotionPref>
            label="Motion"
            value={s.motion}
            options={[
              ["system", "System"],
              ["reduce", "Reduced"],
              ["full", "Full"],
            ]}
            onChange={(motion) => s.set({ motion })}
          />
          <Seg<"off" | "on">
            label="Sound"
            value={s.sound ? "on" : "off"}
            options={[
              ["off", "Off"],
              ["on", "On"],
            ]}
            onChange={(v) => {
              s.set({ sound: v === "on" });
              if (v === "on") setTimeout(() => playTier(3), 0);
            }}
          />
          <label className="setting">
            <span className="legend">Display name</span>
            <input
              className="input"
              aria-describedby="name-hint"
              maxLength={20}
              value={s.playerName}
              onChange={(e) => s.set({ playerName: e.target.value.replace(/[^\p{L}\p{N} ._-]/gu, "") })}
              onBlur={() => void pushDisplayName(s.playerName).catch(() => {})}
              autoComplete="nickname"
            />
            <span id="name-hint" className="field-msg">
              Other players see it in party rooms, and next to your score on leaderboards once you sign in. Up to 20
              letters or numbers.
            </span>
          </label>
        </div>
        <p className="small muted">
          Settings are saved on this device. Stats are too, and follow you to other devices once you have an account.
        </p>
      </div>
    </PageStage>
  );
}
