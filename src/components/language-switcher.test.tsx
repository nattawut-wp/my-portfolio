import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { LanguageSwitcher } from "@/components/language-switcher";

// จำลองว่าตอนนี้อยู่ที่หน้า /en/work/vessel (ในเทสต์ไม่มี Next.js router จริง)
vi.mock("next/navigation", () => ({ usePathname: () => "/en/work/vessel" }));

describe("LanguageSwitcher", () => {
  beforeEach(() => {
    document.cookie = "NEXT_LOCALE=; max-age=0; path=/";
  });

  it("links to the same page in each language", () => {
    render(<LanguageSwitcher locale="en" label="Language" />);
    expect(screen.getByRole("link", { name: "EN" })).toHaveAttribute("href", "/en/work/vessel");
    expect(screen.getByRole("link", { name: "TH" })).toHaveAttribute("href", "/th/work/vessel");
  });

  it("marks the current language", () => {
    render(<LanguageSwitcher locale="en" label="Language" />);
    expect(screen.getByRole("link", { name: "EN" })).toHaveAttribute("aria-current", "true");
    expect(screen.getByRole("link", { name: "TH" })).not.toHaveAttribute("aria-current");
  });

  it("remembers the chosen language in a cookie", async () => {
    const user = userEvent.setup();
    render(<LanguageSwitcher locale="en" label="Language" />);
    await user.click(screen.getByRole("link", { name: "TH" }));
    expect(document.cookie).toContain("NEXT_LOCALE=th");
  });
});
