import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { expectNoAxeViolations } from "../../../test/axe";
import { DEMO_PROVIDERS } from "./fixtures";
import ProviderButtons from "./ProviderButtons";

describe("ProviderButtons", () => {
  it("puts a button per provider under an 'or', in order, and names the one pressed", async () => {
    const onProvider = vi.fn();
    render(<ProviderButtons providers={DEMO_PROVIDERS} onProvider={onProvider} action="signIn" testId="providers" />);
    expect(screen.getByText("or")).toBeInTheDocument();
    expect(screen.getAllByRole("button").map((button) => button.textContent)).toEqual(["Sign in with Google", "Sign in with GitHub"]);
    await userEvent.setup().click(screen.getByRole("button", { name: "Sign in with GitHub" }));
    expect(onProvider).toHaveBeenCalledWith("github");
  });

  it("words the buttons for signing up", () => {
    render(<ProviderButtons providers={DEMO_PROVIDERS} onProvider={vi.fn()} action="signUp" testId="providers" />);
    expect(screen.getByRole("button", { name: "Sign up with Google" })).toBeInTheDocument();
  });

  it("is nothing at all with no provider", () => {
    const { container } = render(<ProviderButtons providers={[]} onProvider={vi.fn()} action="signIn" testId="providers" />);
    expect(container).toBeEmptyDOMElement();
  });

  it("turns every button off", () => {
    render(<ProviderButtons providers={DEMO_PROVIDERS} onProvider={vi.fn()} action="signIn" disabled testId="providers" />);
    for (const button of screen.getAllByRole("button")) expect(button).toBeDisabled();
  });

  it("has no WCAG A / AA violations", async () => {
    render(<ProviderButtons providers={DEMO_PROVIDERS} onProvider={vi.fn()} action="signIn" testId="providers" />);
    await expectNoAxeViolations(screen.getByTestId("providers"));
  });
});
