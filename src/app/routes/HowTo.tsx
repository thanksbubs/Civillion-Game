import { Link } from "react-router-dom";
import { FE_SPEC_LABEL } from "../../engine/fe.ts";
import { FT_PER_POINT, PROMPTS_PER_ROUND, SECONDS_PER_PROMPT, TIERS } from "../../engine/scoring.ts";
import { PageStage } from "../components/PageStage.tsx";
import { TierBadge } from "../components/TierBadge.tsx";

export function HowTo() {
  return (
    <PageStage title="How to play" lede="Name the answer nobody else thinks of." narrow>
      <article className="stack prose">
        <p>
          Each round has {PROMPTS_PER_ROUND} prompts like <q>Name a type of bridge</q>. You get {SECONDS_PER_PROMPT}{" "}
          seconds per prompt and one accepted answer each. Any correct answer on our list counts. The{" "}
          <strong>rarer</strong> your answer, the more it scores.
        </p>
        <p>
          Wrong answers cost nothing but time. You’ll see <q>Not on our list</q> and can keep trying. Answers that are
          too vague (<q>steel</q> when we want a kind of steel member) or that you already used get their own message.
        </p>

        <h2>Rarity tiers</h2>
        <p>Tiers measure how obscure an answer is for a civil engineer, not how important it is.</p>
        <ul className="tier-list">
          {TIERS.map((t) => (
            <li key={t.tier}>
              <TierBadge tier={t.tier} />
              <span className="muted">{t.blurb}</span>
            </li>
          ))}
        </ul>
        <p className="small muted">
          Typos, abbreviations and Greek letters are forgiven when they can’t be mistaken for another answer: <q>LTB</q>
          , <q>w/c ratio</q> and <q>tau</q> all work.
        </p>

        <h2>The skyscraper</h2>
        <p>
          Every point adds {FT_PER_POINT} feet to your tower. A perfect round passes famous structures on the way up, from
          the Statue of Liberty to the Burj Khalifa. Heights come from official and CTBUH sources.
        </p>

        <h2>Modes</h2>
        <dl className="modes-dl">
          <dt>Daily</dt>
          <dd>
            Everyone gets the same seven prompts, easy to hard, from seven different topics. One scored attempt; a new
            daily every midnight US Eastern. Keep your streak alive.
          </dd>
          <dt>Practice</dt>
          <dd>Unlimited rounds from the topics you choose. Works offline once loaded.</dd>
          <dt>FE Exam Mode</dt>
          <dd>
            Prompts drawn in proportion to the {FE_SPEC_LABEL}, with a weak-areas report after each round. It’s a recall
            drill, not a replacement for working problems with the FE Reference Handbook.
          </dd>
          <dt>Hard Hat Party</dt>
          <dd>
            Players take turns naming answers to one prompt; an answer someone already gave doesn’t count. Run out of
            time and you lose a hard hat; lose them all (three by default) and you’re off site. Each lost hat shows the
            rarest and most common answers nobody found. Play on one device or online with a four-letter room code; in a
            room the host’s Skip moves everyone on, and everyone else’s Skip counts as “ready”.
          </dd>
        </dl>

        <h2>Sharing</h2>
        <p>Your result shares as colored squares, one per prompt, with no answers in it, so nobody gets spoiled.</p>
        <Link className="btn btn-primary btn-lg" to="/">
          Let’s build
        </Link>
      </article>
    </PageStage>
  );
}
