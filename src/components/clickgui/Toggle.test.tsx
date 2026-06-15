import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Toggle } from "./Toggle";

describe("Toggle", () => {
  it("reflects the checked state", () => {
    render(<Toggle checked onChange={() => {}} testId="t" />);
    expect(screen.getByTestId("t")).toHaveAttribute("aria-checked", "true");
  });

  it("fires onChange when clicked", () => {
    const onChange = vi.fn();
    render(<Toggle checked={false} onChange={onChange} testId="t" />);
    fireEvent.click(screen.getByTestId("t"));
    expect(onChange).toHaveBeenCalledTimes(1);
  });
});
