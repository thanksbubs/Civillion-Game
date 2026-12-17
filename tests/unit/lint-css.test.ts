import { describe, expect, it } from "vitest";
import { lintAll, lintCss, lintTsx, lintUndefined, lintUnusedTokens } from "../../scripts/lint-css.ts";

describe("design-token lint", () => {
  it("the codebase is clean", () => {
    const found = lintAll();
    expect(found.map((f) => `${f.file}:${f.line} ${f.rule}`)).toEqual([]);
  });

  it("flags raw values outside tokens.css", () => {
    const css = [
      ".a { color: #ff0000; }",
      ".b { padding: 12px; }",
      ".c { transition: opacity 0.2s ease; }",
      ".d { animation: x 1s cubic-bezier(0, 0, 1, 1); }",
      ".e {",
      "  font-size: 1.1rem;",
      "  border-radius: 14px;",
      "  box-shadow: 0 2px 4px var(--rule);",
      "  letter-spacing: 0.2em;",
      "}",
      "@media (max-width: 720px) {}",
      ".f { margin: -var(--s2); }",
    ].join("\n");
    const rules = lintCss("x.css", css).map((f) => f.rule);
    expect(rules).toEqual(
      expect.arrayContaining([
        "colour literal: use a colour token",
        "px value: use a space, size or line token",
        "duration literal: use --dur-*",
        "easing literal: use --ease-*",
        "font-size must come from its scale",
        "border-radius must come from its scale",
        "letter-spacing must come from its scale",
        "px in media query: use em",
        "negated var() is invalid CSS: use calc(-1 * var(--x))",
      ]),
    );
  });

  it("accepts token use", () => {
    const css =
      ".a { color: var(--ink); padding: var(--s3) var(--s4); border-radius: var(--r2); font-size: var(--fs-3); box-shadow: var(--e2); transition: opacity var(--dur-2) var(--ease-ui); }";
    expect(lintCss("x.css", css)).toEqual([]);
  });

  it("flags colour literals in components and undefined tokens", () => {
    expect(lintTsx("src/app/X.tsx", '<rect fill="#ff6b1a" />')).toHaveLength(1);
    const found = lintUndefined([
      { file: "t.css", src: ":root { --ink: #000; }" },
      { file: "a.css", src: ".a { color: var(--ink); background: var(--nope); }" },
    ]);
    expect(found.map((f) => f.rule)).toEqual(["undefined token --nope"]);
  });

  it("flags tokens nothing uses", () => {
    const found = lintUnusedTokens([
      { file: "src/styles/tokens.css", src: ":root {\n  --ink: #000;\n  --old: #111;\n}\n[data-theme] {\n  --old: #222;\n}" },
      { file: "a.css", src: ".a { color: var(--ink); }" },
    ]);
    expect(found.map((f) => f.rule)).toEqual(["unused token --old"]);
  });
});
