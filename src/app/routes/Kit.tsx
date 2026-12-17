import { useState } from "react";
import type { Tier } from "../../engine/types.ts";
import { Button, ButtonLink } from "../components/Button.tsx";
import { Field, Input } from "../components/Field.tsx";
import { ListRow } from "../components/ListRow.tsx";
import { Panel } from "../components/Panel.tsx";
import { Pips } from "../components/Pips.tsx";
import { Readout } from "../components/Readout.tsx";
import { Seg } from "../components/Seg.tsx";
import { Sheet } from "../components/Sheet.tsx";
import { Tabs } from "../components/Tabs.tsx";
import { TierBadge } from "../components/TierBadge.tsx";
import { Timer } from "../components/Timer.tsx";
import { Toast } from "../components/Toast.tsx";
import { Toggle } from "../components/Toggle.tsx";

/**
 * Component kit: every shared control in every state, on one page. Not linked from the app;
 * used for design review (npm run shots) and as a reference when building screens.
 */
export function Kit() {
  const [tab, setTab] = useState<"daily" | "alltime" | "streaks">("daily");
  const [seg, setSeg] = useState<"dark" | "light" | "system">("dark");
  const [on, setOn] = useState<Record<string, boolean>>({ Statics: true, Geotech: true, Fluids: false });
  const [sheet, setSheet] = useState(false);
  const tiers: Tier[] = [0, 1, 2, 3, 4, 5];
  return (
    <div className="stack kit">
      <h1>Component kit</h1>
      <p className="muted">Every shared control in every state. Hover and keyboard focus are live; the forced states are labelled.</p>

      <Panel aria-labelledby="k-btn" className="stack">
        <h2 id="k-btn">Buttons</h2>
        <div className="kit-row">
          <Button variant="primary">Play Daily #3</Button>
          <Button>Play again</Button>
          <Button variant="ghost">Skip this prompt</Button>
          <Button variant="primary" loading>
            Saving
          </Button>
          <Button variant="primary" disabled>
            Submit
          </Button>
          <Button disabled>Disabled</Button>
          <ButtonLink to="/" variant="ghost">
            Home (link)
          </ButtonLink>
        </div>
        <div className="kit-row">
          <Button variant="primary" size="lg">
            Start the party
          </Button>
          <Button size="sm">Copy link</Button>
          <Button variant="ghost" size="sm">
            Clear
          </Button>
          <button type="button" className="link-btn">
            Use a password instead
          </button>
        </div>
      </Panel>

      <Panel aria-labelledby="k-in" className="stack">
        <h2 id="k-in">Inputs</h2>
        <div className="kit-grid">
          <Field label="Your name" hint="Shown to the other players.">
            {(f) => <Input id={f.id} aria-describedby={f.describedBy} placeholder="Ada" />}
          </Field>
          <Field label="Join with a code" error="No room with that code. Check the letters.">
            {(f) => <Input id={f.id} aria-describedby={f.describedBy} invalid={f.invalid} defaultValue="QXZP" />}
          </Field>
          <Field label="Answer (disabled)">{(f) => <Input id={f.id} disabled defaultValue="Counterfort wall" />}</Field>
        </div>
      </Panel>

      <Panel aria-labelledby="k-tg" className="stack">
        <h2 id="k-tg">Toggles and choices</h2>
        <div className="chips" role="group" aria-label="Topics">
          {Object.keys(on).map((k) => (
            <Toggle key={k} on={!!on[k]} onClick={() => setOn({ ...on, [k]: !on[k] })}>
              {k}
            </Toggle>
          ))}
          <Toggle on={false} disabled>
            Disabled
          </Toggle>
        </div>
        <Seg
          label="Theme"
          value={seg}
          options={[
            ["dark", "Dark"],
            ["light", "Light"],
            ["system", "Match device"],
          ]}
          onChange={setSeg}
        />
      </Panel>

      <Panel aria-labelledby="k-tabs" className="stack">
        <h2 id="k-tabs">Tabs</h2>
        <Tabs
          label="Leaderboard"
          tabs={
            [
              ["daily", "Daily"],
              ["alltime", "All-time"],
              ["streaks", "Streaks"],
            ] as const
          }
          value={tab}
          onChange={setTab}
        >
          <p className="muted">Panel for {tab}. Arrow keys move between tabs.</p>
        </Tabs>
      </Panel>

      <Panel aria-labelledby="k-tier" className="stack">
        <h2 id="k-tier">Tier badges</h2>
        <div className="kit-row">
          {tiers.map((t) => (
            <TierBadge key={t} tier={t} />
          ))}
          <TierBadge tier={null} />
        </div>
        <div className="kit-row">
          {tiers.map((t) => (
            <TierBadge key={t} tier={t} showPoints={false} />
          ))}
        </div>
      </Panel>

      <Panel aria-labelledby="k-play" className="stack">
        <h2 id="k-play">Timer, progress and readouts</h2>
        <Timer deadline={17_000} total={25} now={0} running />
        <Timer deadline={4_000} total={25} now={0} running />
        <Pips results={[5, null, 0, 3]} current={4} total={7} />
        <div className="kit-row kit-readouts">
          <Readout label="Height" value="1,240" unit="ft" size="lg" />
          <Readout label="Points" value="310" />
          <Readout label="Prompt" value="4" unit="of 7" />
          <Readout label="Streak" value="12" unit="days" size="sm" />
        </div>
      </Panel>

      <Panel aria-labelledby="k-list" className="stack">
        <h2 id="k-list">List rows</h2>
        <ul className="list">
          <ListRow tier={5} name="Counterfort wall" note="Cantilever wall stiffened by rear buttresses" meta="100" />
          <ListRow tier={4} name="Crib wall" note="Interlocking timber or precast boxes filled with soil" meta="85" />
          <ListRow tier={3} name="Soil nail wall" meta="60" mine />
          <ListRow tier={1} name="Sheet pile wall" meta="15" />
          <ListRow tier={0} name="Gravity wall" meta="10" />
        </ul>
      </Panel>

      <div className="kit-grid">
        <Panel aria-labelledby="k-panel" className="stack">
          <h2 id="k-panel">Panel</h2>
          <p className="muted">Raised: one per region. Never put a raised panel inside another.</p>
          <div className="well">A well: a recessed area inside a panel, for a share preview or a code.</div>
        </Panel>
        <Panel tone="flat" aria-labelledby="k-flat" className="stack">
          <h2 id="k-flat">Flat panel</h2>
          <p className="muted">Same surface without the shadow, for long lists of items.</p>
        </Panel>
      </div>

      <Panel aria-labelledby="k-sheet" className="stack">
        <h2 id="k-sheet">Sheet and toast</h2>
        <div className="kit-row">
          <Button onClick={() => setSheet(true)}>Open a sheet</Button>
        </div>
        <div className="toast kit-toast">Result copied. Paste it anywhere.</div>
      </Panel>
      <Sheet
        open={sheet}
        onClose={() => setSheet(false)}
        title="This should count"
        actions={
          <>
            <Button variant="ghost" onClick={() => setSheet(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={() => setSheet(false)}>
              Send report
            </Button>
          </>
        }
      >
        <p className="muted">Tell us which answer you think we missed. A reviewer checks every report.</p>
      </Sheet>
      <Toast message="" />
    </div>
  );
}
