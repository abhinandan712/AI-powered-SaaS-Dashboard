import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Button } from "@/components/ui/button";

describe("Button component", () => {
  it("renders children and triggers click handler", () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Save Changes</Button>);

    const btn = screen.getByRole("button", { name: "Save Changes" });
    expect(btn).toBeInTheDocument();

    fireEvent.click(btn);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("respects the disabled prop", () => {
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Submit
      </Button>
    );

    const btn = screen.getByRole("button", { name: "Submit" });
    expect(btn).toBeDisabled();
    fireEvent.click(btn);
    expect(onClick).not.toHaveBeenCalled();
  });
});
