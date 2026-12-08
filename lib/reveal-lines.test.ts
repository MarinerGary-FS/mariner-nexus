import { describe, expect, it } from "vitest";
import { groupLines, wrapSegments } from "./reveal-lines";

describe("headline lines", () => {
  it("keeps every character of the heading", () => {
    for (const text of ["We build intelligent digital systems.", "Solution-specific — by design", "What could yours become?"]) {
      expect(wrapSegments(text).join("")).toBe(text);
    }
  });

  it("allows a line to end after a hyphen or dash", () => {
    expect(wrapSegments("Strategy-led work")).toEqual(["Strategy-", "led ", "work"]);
  });

  it("follows the rendered line positions", () => {
    expect(groupLines([
      { text: "We ", top: 10 }, { text: "build ", top: 10.5 }, { text: "systems.", top: 90 },
    ])).toEqual(["We build ", "systems."]);
  });
});
