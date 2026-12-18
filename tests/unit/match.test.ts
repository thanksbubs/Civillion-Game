import { describe, expect, it } from "vitest";
import { leftovers, match, type MatchResult } from "../../src/engine/match.ts";
import { mk } from "./helpers.ts";

const name = (r: MatchResult) => (r.kind === "match" || r.kind === "duplicate" ? r.answer.name : r.kind);

const fluids = mk("Name a dimensionless number used in fluid mechanics", [
  "Reynolds number|Re",
  "Mach number|Ma",
  "Froude number|Fr;Drag coefficient|Cd",
  "Euler number|Eu;Weber number|We",
  "Cauchy number;Prandtl number|Pr",
  "Bond number|Eotvos number;Knudsen number|Kn",
]);
const clay = mk("Name a clay mineral", [
  "Kaolinite",
  "Montmorillonite|smectite",
  "Illite",
  "Chlorite;Vermiculite",
  "Halloysite;Attapulgite|palygorskite",
  "Sepiolite;Allophane",
]);
const steel = mk("Name a buckling or stability limit state in steel design", [
  "Flexural buckling|column buckling;Local buckling",
  "Lateral-torsional buckling|LTB|lateral torsional buckling",
  "Torsional buckling;Flange local buckling|FLB",
  "Web local buckling|WLB;Flexural-torsional buckling|FTB",
  "Web crippling;Web sidesway buckling",
  "Distortional buckling;Panel zone shear",
]);
const flow = mk("Name a device that measures flow rate", [
  "Venturi meter|venturi tube",
  "Orifice meter|orifice plate",
  "Pitot tube",
  "Venturi flume;Magnetic flowmeter|mag meter",
  "Parshall flume;Coriolis flowmeter",
  "Dall tube;Elbow meter",
]);
const concrete = mk("Name a concrete mix design parameter", [
  "Water-cement ratio|w/c|water cement ratio|w/c ratio",
  "Slump",
  "Air content",
  "Water-cementitious materials ratio|w/cm",
  "Fineness modulus|FM",
  "Paste-aggregate ratio",
]);
const refrig = mk("Name a refrigerant", ["R-22|HCFC-22", "R-410A", "R-134a", "R-32", "R-1234yf", "R-744|CO2"]);
const cement = mk("Name a type of portland cement", [
  "Type I|Type 1|ordinary portland cement",
  "Type II|Type 2",
  "Type III|Type 3|high early strength",
  "Type V|Type 5|sulfate resisting",
  "Type IV|Type 4|low heat of hydration",
  "Type IL|portland-limestone cement",
]);
const loads = mk("Name a load type in ASCE 7", [
  "Dead load|D;Live load|L",
  "Snow load|S;Wind load|W",
  "Earthquake load|E|seismic load",
  "Rain load|R;Roof live load|Lr",
  "Flood load|Fa;Ice load|Di",
  "Self-straining load|T;Tsunami load",
]);
const structural = mk("Name a structural analysis method", [
  "Moment distribution|Hardy Cross method",
  "Slope-deflection method",
  "Stiffness method|direct stiffness method",
  "Force method|flexibility method",
  "Stiffness matrix",
  "Kani's method",
]);
const binders = mk("Name a type of asphalt binder or bituminous material", [
  "Asphalt cement|AC",
  "Cutback asphalt",
  "Asphalt emulsion|emulsified asphalt",
  "Polymer-modified asphalt|PMA",
  "Rubberized asphalt|asphalt rubber",
  "Gilsonite|uintaite|natural asphalt",
]);
const bolts = mk("Name a bolted-connection term", [
  "Bolt shear",
  "Bearing",
  "Slip-critical",
  "Edge distance",
  "Width-thickness ratio|b/t",
  "Prying action",
]);

describe("exact and alias matches", () => {
  it.each([
    [fluids, "Reynolds number", "Reynolds number"],
    [fluids, "re", "Reynolds number"],
    [fluids, "reynolds", "Reynolds number"],
    [steel, "LTB", "Lateral-torsional buckling"],
    [steel, "lateral torsional buckling", "Lateral-torsional buckling"],
    [concrete, "w/c", "Water-cement ratio"],
    [concrete, "water cement ratio", "Water-cement ratio"],
    [concrete, "w/cm", "Water-cementitious materials ratio"],
    [loads, "snow", "Snow load"],
    [loads, "seismic", "Earthquake load"],
    [cement, "type 3", "Type III"],
    [cement, "type iii", "Type III"],
  ])("%#: %s", (cp, input, expected) => {
    expect(name(match(cp, input))).toBe(expected);
  });
});

describe("typos", () => {
  it.each([
    [fluids, "reynlods number", "Reynolds number"],
    [fluids, "reynods", "Reynolds number"],
    [clay, "montmorrilonite", "Montmorillonite"],
    [clay, "kaolonite", "Kaolinite"],
    [steel, "lateral torsinal bukling", "Lateral-torsional buckling"],
    [steel, "flexural torsinal buckling", "Flexural-torsional buckling"],
    [fluids, "prandtl", "Prandtl number"],
    [fluids, "prandlt number", "Prandtl number"],
  ])("%#: %s", (cp, input, expected) => {
    expect(name(match(cp, input))).toBe(expected);
  });
  it("requires the first letter on fuzzy matches", () => {
    expect(name(match(clay, "lllite"))).toBe("none");
  });
  it("only accepts swapped letters on 4–5 letter keys", () => {
    const loads2 = mk("Name a load type", [
      "Dead load",
      "Live load",
      "Snow load",
      "Wind load",
      "Flood load",
      "Ice load",
    ]);
    expect(name(match(loads2, "lvie"))).toBe("Live load");
    expect(name(match(loads2, "life"))).toBe("none");
    expect(name(match(loads2, "food"))).toBe("none");
    expect(name(match(loads2, "snwo"))).toBe("Snow load");
  });
});

describe("digits, roman numerals, letters and slashes never fuzz", () => {
  it("R-22 is not R-32", () => {
    expect(name(match(refrig, "R-23"))).toBe("none");
    expect(name(match(refrig, "R 32"))).toBe("R-32");
    expect(name(match(refrig, "r22"))).toBe("R-22");
  });
  it("Type I is not Type II", () => {
    expect(name(match(cement, "type ii"))).toBe("Type II");
    expect(name(match(cement, "type vi"))).toBe("none");
    expect(name(match(cement, "type i"))).toBe("Type I");
  });
  it("letter designators never fuzz, and Type A is not just 'type'", () => {
    const trench = mk("Name an excavation or trench safety term", [
      "Trench box|trench shield;Sloping",
      "Benching;Shoring",
      "Type A soil|Type A;Type B soil|Type B",
      "Type C soil|Type C;Spoil pile",
      "Competent person;Cave-in",
      "Stable rock;Fissured soil",
    ]);
    expect(name(match(trench, "type a"))).toBe("Type A soil");
    expect(name(match(trench, "Type B soil"))).toBe("Type B soil");
    expect(name(match(trench, "type d"))).toBe("none");
    expect(name(match(trench, "type e soil"))).toBe("none");
    expect(name(match(trench, "type"))).toBe("vague");
  });
  it("word endings don't matter (welded / welding / weld), but a lone word only reaches a one-word answer", () => {
    const p = mk("Name a process or failure in steel or concrete", [
      "Necking;Welding|welded joint",
      "Pipe bursting;Tipping",
      "Map cracking;Yielding",
      "Hot weather placing;Shrinkage",
      "Galvanizing;Grading",
      "Positive moment;Position",
    ]);
    expect(name(match(p, "necked"))).toBe("Necking");
    expect(name(match(p, "tipped"))).toBe("Tipping");
    expect(name(match(p, "weld"))).toBe("Welding");
    expect(name(match(p, "pipe burst"))).toBe("Pipe bursting");
    expect(name(match(p, "map cracked"))).toBe("Map cracking");
    expect(name(match(p, "graded"))).toBe("Grading");
    expect(name(match(p, "place"))).toBe("none");
    expect(name(match(p, "positive"))).not.toBe("Position");
  });
  it("a partial match never crosses a different number", () => {
    const codes = mk("Name a US building code or design standard", [
      "ACI 318|ACI;AISC 360|AISC",
      "ASCE 7;IBC|International Building Code",
      "NDS;TMS 402",
      "AASHTO LRFD;ACI 301",
      "AWS D1.1;MUTCD",
      "ACI 117;NFPA 5000",
    ]);
    expect(name(match(codes, "ACI 318-19"))).toBe("ACI 318");
    expect(name(match(codes, "aci 301"))).toBe("ACI 301");
    expect(name(match(codes, "ACI 999"))).toBe("none");
    expect(name(match(codes, "AISC 341"))).toBe("none");
  });
  it("b/t never fuzzes into bolt, bolt never into b/t", () => {
    expect(name(match(bolts, "b/t"))).toBe("Width-thickness ratio");
    expect(name(match(bolts, "bolt"))).not.toBe("Width-thickness ratio");
  });
});

describe("partial matches", () => {
  it("earns a multi-word answer from its distinctive word", () => {
    expect(name(match(flow, "parshall"))).toBe("Parshall flume");
    expect(name(match(flow, "coriolis"))).toBe("Coriolis flowmeter");
  });
  it("prefers the more common answer on ties", () => {
    // "venturi" partially fits "Venturi meter" (tier 0) and "Venturi flume" (tier 3)
    expect(name(match(flow, "venturi"))).toBe("Venturi meter");
  });
  it("accepts a full name with extra words", () => {
    expect(name(match(flow, "a parshall flume device"))).toBe("Parshall flume");
  });
  it("treats 3+ partial hits, or only the prompt's own category words, as too vague", () => {
    expect(name(match(flow, "meter"))).toBe("vague"); // Venturi, Orifice and Elbow meter
    expect(name(match(steel, "buckling"))).toBe("vague"); // the prompt's own word
    expect(name(match(steel, "web"))).toBe("none"); // too short to partially match
  });
  it("uses the prompt's own words as category words", () => {
    expect(name(match(steel, "local"))).toBe("Local buckling");
    expect(name(match(steel, "flange local"))).toBe("Flange local buckling");
  });
  it("lets a qualified vague word through when typed with its category word", () => {
    const cement2 = mk("Name a type of portland or blended cement", [
      "Type I",
      "Type II",
      "Type III",
      "White portland cement",
      "Type IV",
      "Type V",
    ]);
    expect(name(match(cement2, "white"))).toBe("vague");
    expect(name(match(cement2, "white cement"))).toBe("White portland cement");
  });
});

describe("a vague core word is not a partial-match handle", () => {
  it("'schedule of values' does not score Bid schedule just because 'bid' is a prompt word", () => {
    const bid = mk("Name a document, form or event in a construction bid process", [
      "Bid bond",
      "Bid schedule",
      "Addendum",
      "Prebid meeting",
    ]);
    expect(name(match(bid, "schedule of values"))).not.toBe("Bid schedule");
    expect(name(match(bid, "project schedule"))).not.toBe("Bid schedule");
    expect(name(match(bid, "bid schedule"))).toBe("Bid schedule");
    expect(name(match(bid, "bid schedule form"))).toBe("Bid schedule");
  });
});

describe("one word left after the prompt's words meets the lone-word rules", () => {
  it("'stop sign' is not part of 'Stop ahead' on a warning-sign prompt", () => {
    const signs = mk("Name a warning sign", ["Stop ahead", "Yield ahead", "Deer crossing", "Curve", "Merge"]);
    expect(name(match(signs, "stop sign"))).not.toBe("Stop ahead");
    expect(name(match(signs, "stop ahead sign"))).toBe("Stop ahead");
    expect(name(match(signs, "deer crossing sign"))).toBe("Deer crossing");
  });
});

describe("no typo tolerance in formulas", () => {
  it("'PL/EI' is not 'PL/AE'", () => {
    const f = mk("Name a formula from mechanics of materials", ["PL/AE", "Mc/I", "VQ/Ib", "Tc/J", "P/A"]);
    expect(name(match(f, "PL/EI"))).not.toBe("PL/AE");
    expect(name(match(f, "pl/ae"))).toBe("PL/AE");
  });
});

describe("typos fix letters, not words", () => {
  const t = mk("Name something where thermal expansion must be accounted for", [
    "Bridge expansion joint",
    "Railroad track",
    "Pipeline",
    "Concrete pavement",
  ]);
  it("'expansion bolt' is not 'expansion joint'", () => {
    expect(name(match(t, "expansion bolt"))).not.toBe("Bridge expansion joint");
  });
  it("still forgives a misspelt word and a different word ending", () => {
    expect(name(match(t, "bridge expanson joint"))).toBe("Bridge expansion joint");
    expect(name(match(t, "bridge expansion joints"))).toBe("Bridge expansion joint");
  });
  it("a name buried in extra words must be typed in full", () => {
    const v = mk("Name a vector quantity", ["Force", "Velocity", "Momentum", "Acceleration", "Displacement"]);
    expect(name(match(v, "moment of inertia"))).not.toBe("Momentum");
  });
});

describe("slips anywhere in a word", () => {
  const h = mk("Name a famous structure", ["Sydney Opera House", "Golden Gate Bridge", "Hoover Dam", "Constant percentage loss"]);
  it("forgives a dropped first letter of a later word", () => {
    expect(name(match(h, "sydney pera house"))).toBe("Sydney Opera House");
  });
  it("forgives one slip in each word of a long name", () => {
    expect(name(match(h, "goldn gat bridge"))).toBe("Golden Gate Bridge");
    expect(name(match(h, "cnstant percetage loss"))).toBe("Constant percentage loss");
  });
  it("a slip never turns into a different word", () => {
    expect(name(match(h, "hoover tower"))).not.toBe("Hoover Dam");
  });
});

describe("different real things are never typos of each other", () => {
  it("'parthenon' is not a misspelt 'pantheon'", () => {
    const r = mk("Name a structure the ancient Romans built", ["Colosseum", "Pantheon", "Aqueduct", "Roman road", "Baths"]);
    expect(name(match(r, "parthenon"))).not.toBe("Pantheon");
    expect(name(match(r, "panthon"))).toBe("Pantheon");
  });
});

describe("vague single words never award obscure answers", () => {
  it("stiffness does not award Stiffness matrix", () => {
    expect(name(match(structural, "stiffness"))).not.toBe("Stiffness matrix");
  });
  it("asphalt does not award Gilsonite", () => {
    expect(name(match(binders, "asphalt"))).not.toBe("Gilsonite");
    expect(name(match(binders, "natural asphalt"))).toBe("Gilsonite");
  });
  it("generic words return vague or none, never a match", () => {
    for (const w of [
      "test",
      "method",
      "load",
      "number",
      "factor",
      "ratio",
      "power",
      "point",
      "value",
      "thing",
      "stuff",
    ]) {
      for (const cp of [fluids, clay, steel, flow, concrete, loads, structural, binders, bolts]) {
        expect(["vague", "none"]).toContain(match(cp, w).kind);
      }
    }
  });
});

describe("people", () => {
  const people = mk("Name a famous structural engineer", [
    "John Roebling|Roebling;Gustave Eiffel|Eiffel",
    "Fazlur Khan|Khan;Othmar Ammann|Ammann",
    "Thomas Telford|Telford;Robert Maillart|Maillart",
    "William Arrol|Arrol;Benjamin Baker|Baker",
    "Joseph Strauss|Strauss;James Eads|Eads",
    "Leon Moisseiff|Moisseiff;Pier Luigi Nervi|Nervi",
  ]);
  it("a first name alone never scores a person", () => {
    for (const first of ["william", "thomas", "robert", "joseph", "benjamin", "gustave", "williams"])
      expect(name(match(people, first))).not.toMatch(/^[A-Z]/);
  });
  it("surnames and full names still score", () => {
    expect(name(match(people, "telford"))).toBe("Thomas Telford");
    expect(name(match(people, "william arrol"))).toBe("William Arrol");
    expect(name(match(people, "maillard"))).toBe("Robert Maillart");
    expect(name(match(people, "gustave eifel"))).toBe("Gustave Eiffel");
  });
});

describe("result kinds", () => {
  it("reports duplicates", () => {
    const r = match(fluids, "reynolds", new Set([0]));
    expect(r.kind).toBe("duplicate");
  });
  it("reports empty input", () => {
    expect(match(fluids, "   ").kind).toBe("empty");
    expect(match(fluids, "!!!").kind).toBe("empty");
  });
  it("reports none for junk", () => {
    expect(match(fluids, "banana").kind).toBe("none");
    expect(match(fluids, "asdfgh").kind).toBe("none");
  });
});

describe("leftovers", () => {
  it("lists the rarest and most common unsaid answers, never the same one twice", () => {
    const { rare, common, total } = leftovers(fluids, new Set([0]), 5);
    expect(total).toBe(fluids.answers.length - 1);
    expect(rare[0]!.tier).toBe(5);
    expect(common[0]!.tier).toBe(1);
    const both = rare.filter((a) => common.some((c) => c.i === a.i));
    expect(both).toEqual([]);
  });
});
