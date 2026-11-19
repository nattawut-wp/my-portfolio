import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { ThemeProvider } from "@/components/theme-provider";
import { ThemeToggle } from "@/components/theme-toggle";

const labels = { toLight: "Switch to light mode", toDark: "Switch to dark mode" };

function renderToggle() {
  return render(
    <ThemeProvider>
      <ThemeToggle labels={labels} />
    </ThemeProvider>,
  );
}

describe("ThemeToggle", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.className = "";
  });

  it("starts in dark mode by default", async () => {
    renderToggle();
    expect(document.documentElement).toHaveClass("dark");
    expect(await screen.findByRole("button", { name: labels.toLight })).toBeInTheDocument();
  });

  it("switches to light mode and back", async () => {
    const user = userEvent.setup();
    renderToggle();

    await user.click(await screen.findByRole("button", { name: labels.toLight }));
    expect(document.documentElement).toHaveClass("light");
    expect(document.documentElement).not.toHaveClass("dark");

    await user.click(screen.getByRole("button", { name: labels.toDark }));
    expect(document.documentElement).toHaveClass("dark");
  });

  it("remembers the choice for the next visit", async () => {
    const user = userEvent.setup();
    renderToggle();
    await user.click(await screen.findByRole("button", { name: labels.toLight }));
    expect(localStorage.getItem("theme")).toBe("light");
  });
});
