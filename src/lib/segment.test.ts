import { describe, expect, it } from "vitest";
import { segmentText } from "@/lib/segment";

describe("segmentText", () => {
  it("splits English into words and letters, keeping spaces", () => {
    const words = segmentText("Hi you", "en");
    expect(words).toEqual([["H", "i"], [" "], ["y", "o", "u"]]);
  });

  it("keeps Thai vowels and tone marks attached to their consonant", () => {
    const letters = segmentText("ที่นี่", "th").flat();
    expect(letters).toEqual(["ที่", "นี่"]);
  });

  it("splits Thai (which has no spaces) into separate words so lines can wrap", () => {
    const words = segmentText("งานออกแบบส่วนใหญ่คือการรับฟัง", "th");
    expect(words.length).toBeGreaterThan(1);
  });

  it.each([
    ["en", "A few things I’ve shipped lately."],
    ["th", "หกทีมที่ผมรู้จักโปรดักต์ของเขาอย่างขึ้นใจ"],
    ["th", "Interface ที่ดีที่สุดคือสิ่งที่คุณใช้"],
  ] as const)("never loses or changes characters (%s)", (locale, text) => {
    expect(segmentText(text, locale).flat().join("")).toBe(text);
  });
});
