import { describe, expect, it } from "vitest";
import { keyInfo, osa, promptCoreWords, root, signature, stem, tokens, tolerance } from "../../src/engine/normalize.ts";

describe("tokens", () => {
  it("lowercases, strips accents and punctuation, drops stopwords", () => {
    expect(tokens("The Coulomb's Theory of Earth Pressure")).toEqual(["coulomb", "theory", "earth", "pressure"]);
    expect(tokens("Mohr–Coulomb")).toEqual(["mohr", "coulomb"]);
    expect(tokens("Béton armé")).toEqual(["beton", "arme"]);
  });
  it("spells out Greek letters", () => {
    expect(tokens("σ")).toEqual(["sigma"]);
    expect(tokens("Δ")).toEqual(["delta"]);
    expect(tokens("μ")).toEqual(["mu"]);
    expect(tokens("µ")).toEqual(["mu"]); // micro sign
    expect(tokens("φMn")).toEqual(["phi", "mn"]);
  });
  it("maps %, +, & and keeps / as its own token", () => {
    expect(tokens("5% damping")).toEqual(["5", "percent", "damping"]);
    expect(tokens("1.2D + 1.6L")).toEqual(["12d", "plus", "16l"]);
    expect(tokens("b/t")).toEqual(["b", "sl", "t"]);
    expect(tokens("w/c ratio")).toEqual(["w", "sl", "c", "ratio"]);
  });
  it("keeps a lone stopword symbol rather than losing it", () => {
    expect(tokens("A")).toEqual(["a"]);
    expect(tokens("a beam")).toEqual(["beam"]);
  });
  it("stems plurals lightly", () => {
    expect(stem("piles")).toBe("pile");
    expect(stem("properties")).toBe("property");
    expect(stem("trusses")).toBe("truss");
    expect(stem("stress")).toBe("stress");
    expect(stem("modulus")).toBe("modulus");
    expect(stem("analysis")).toBe("analysis");
    expect(stem("gas")).toBe("gas");
  });
});

describe("keys and signatures", () => {
  it("builds full and core keys, using the prompt's own words as category words", () => {
    const loads = promptCoreWords("Name a load type in ASCE 7");
    expect(keyInfo("Snow load", loads)).toMatchObject({ full: "snowload", core: "snow" });
    expect(keyInfo("Snow load").core).toBe(""); // "load" is not a global category word
    const limits = promptCoreWords("Name an Atterberg limit or an index computed from them");
    expect(keyInfo("Plastic limit", limits).core).toBe("plastic");
    expect(keyInfo("Proctor test")).toMatchObject({ full: "proctortest", core: "proctor" });
    expect(keyInfo("Proctor").core).toBe("");
  });
  it("never treats filler prompt words as categories", () => {
    const w = promptCoreWords("Name a type of something you would use");
    for (const f of ["name", "type", "something", "use", "would"]) expect(w.has(f)).toBe(false);
  });
  it("signs digits, roman numerals, letter designators and slashes", () => {
    expect(signature(tokens("R-22"))).toBe("r.22");
    expect(signature(tokens("Type II cement"))).toBe("ii");
    expect(signature(tokens("b/t"))).toBe("b./.t");
    expect(signature(tokens("bolt"))).toBe("");
    expect(signature(tokens("Type A soil"))).toBe("a");
    expect(signature(tokens("Type B soil"))).toBe("b");
  });
  it("does not strip the S off vowel-less acronyms", () => {
    expect(tokens("NRCS")).toEqual(["nrcs"]);
    expect(tokens("NRC")).toEqual(["nrc"]);
    expect(tokens("beams")).toEqual(["beam"]);
  });
  it("keeps the letter A after a label word but drops the article elsewhere", () => {
    expect(tokens("Type A soil")).toEqual(["type", "a", "soil"]);
    expect(tokens("Class A fire")).toEqual(["class", "a", "fire"]);
    expect(tokens("a type of soil")).toEqual(["type", "soil"]);
    expect(tokens("A")).toEqual(["a"]);
  });
  it("finds word roots for -ing and -ed only", () => {
    expect([root("welded"), root("welding"), root("weld")]).toEqual(["weld", "weld", "weld"]);
    expect([root("tipped"), root("tipping")]).toEqual(["tip", "tip"]);
    expect([root("graded"), root("grading"), root("grade")]).toEqual(["grad", "grad", "grad"]);
    expect(root("spring")).toBe("spring");
    expect(root("position")).not.toBe(root("positive"));
  });
  it("keeps the letter A beside a slash, so interest-factor notation stays distinct", () => {
    expect(tokens("P/A")).toEqual(["p", "sl", "a"]);
    expect(tokens("A/F")).toEqual(["a", "sl", "f"]);
    expect(signature(tokens("(P/A, g, i, n)"))).not.toBe(signature(tokens("(P/G, i, n)")));
  });
});

describe("edit distance", () => {
  it("counts adjacent swaps as one edit", () => {
    expect(osa("reynlods", "reynolds", 2)).toBe(1);
    expect(osa("abc", "abc", 0)).toBe(0);
    expect(osa("kitten", "sitting", 5)).toBe(3);
  });
  it("scales tolerance with length", () => {
    expect([3, 4, 7, 8, 10, 11, 14, 15].map(tolerance)).toEqual([0, 1, 1, 2, 2, 3, 3, 4]);
  });
});
