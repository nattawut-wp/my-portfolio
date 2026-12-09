import { describe, expect, it } from "vitest";
import { isActive } from "@/lib/nav";

describe("isActive", () => {
  const home = "/en";

  it("marks Home only on the home page itself", () => {
    expect(isActive("/en", "/en", home)).toBe(true);
    expect(isActive("/en/work", "/en", home)).toBe(false);
  });

  it("marks a section on its own page and its sub-pages", () => {
    expect(isActive("/en/work", "/en/work", home)).toBe(true);
    expect(isActive("/en/work/vessel", "/en/work", home)).toBe(true);
  });

  it("does not match a different page that merely starts with the same letters", () => {
    expect(isActive("/en/workshop", "/en/work", home)).toBe(false);
    expect(isActive("/en/about", "/en/work", home)).toBe(false);
  });
});
