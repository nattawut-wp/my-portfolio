import { describe, expect, it } from "vitest";
import { defaultLocale, getLocaleRedirect, hasLocale, localizePath, locales } from "@/i18n/config";

describe("locales", () => {
  it("supports English and Thai, with English as the default", () => {
    expect(locales).toEqual(["en", "th"]);
    expect(defaultLocale).toBe("en");
  });
});

describe("hasLocale", () => {
  it("accepts supported locales", () => {
    expect(hasLocale("en")).toBe(true);
    expect(hasLocale("th")).toBe(true);
  });

  it("rejects anything else", () => {
    expect(hasLocale("fr")).toBe(false);
    expect(hasLocale("")).toBe(false);
    expect(hasLocale("EN")).toBe(false);
  });
});

describe("localizePath", () => {
  it("swaps the locale segment and keeps the rest of the path", () => {
    expect(localizePath("/en/work/vessel", "th")).toBe("/th/work/vessel");
    expect(localizePath("/th/about", "en")).toBe("/en/about");
  });

  it("handles the locale root", () => {
    expect(localizePath("/en", "th")).toBe("/th");
    expect(localizePath("/th/", "en")).toBe("/en");
  });

  it("adds a locale to a path that has none", () => {
    expect(localizePath("/", "th")).toBe("/th");
    expect(localizePath("/work", "en")).toBe("/en/work");
  });
});

describe("getLocaleRedirect", () => {
  it("does not redirect paths that already have a locale", () => {
    expect(getLocaleRedirect("/en", undefined)).toBeNull();
    expect(getLocaleRedirect("/th/work", "en")).toBeNull();
  });

  it("redirects to English by default", () => {
    expect(getLocaleRedirect("/", undefined)).toBe("/en");
    expect(getLocaleRedirect("/work/lumen", undefined)).toBe("/en/work/lumen");
  });

  it("remembers the language the visitor picked last time (cookie)", () => {
    expect(getLocaleRedirect("/about", "th")).toBe("/th/about");
  });

  it("ignores an unsupported cookie value", () => {
    expect(getLocaleRedirect("/", "fr")).toBe("/en");
  });

  it("does not treat a path that merely starts with a locale as localized", () => {
    expect(getLocaleRedirect("/english", undefined)).toBe("/en/english");
  });
});
