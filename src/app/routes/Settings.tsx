import { useSettings, type MotionPref, type ThemePref } from "../state/settings.ts";
import { playTier } from "../lib/sound.ts";
import { pushDisplayName } from "../lib/sync.ts";

function Seg<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: [T, string][]; onChange: (v: T) => void }) {
  return (
    <fieldset className="setting">
      <legend>{label}</legend>
      <div className="seg" role="radiogroup" aria-label={label}>
        {options.map(([v, text]) => (
          <button key={v} type="button" role="radio" aria-checked={value === v} onClick={() => onChange(v)}>
            {text}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export function Settings() {
  const s = useSettings();
  return (
    <div className="stack narrow">
      <h1>Settings</h1>
      <div className="card stack">
        <Seg<ThemePref>
          label="Theme"
          value={s.theme}
          options={[
            ["system", "System"],
            ["light", "Light"],
            ["dark", "Dark"],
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
          <span className="legend">Display name (for parties and leaderboards)</span>
          <input
            className="input"
            maxLength={20}
            value={s.playerName}
            onChange={(e) => s.set({ playerName: e.target.value.replace(/[^\p{L}\p{N} ._-]/gu, "") })}
            onBlur={() => void pushDisplayName(s.playerName).catch(() => {})}
            autoComplete="nickname"
          />
        </label>
      </div>
      <p className="small muted">Settings are saved on this device. Stats are too, and follow you to other devices once you have an account.</p>
    </div>
  );
}
