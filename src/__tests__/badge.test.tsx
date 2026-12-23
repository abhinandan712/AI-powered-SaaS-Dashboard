import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Badge } from "@/components/ui/badge";

describe("Badge component", () => {
  it("renders label text", () => {
    render(<Badge variant="success">Active</Badge>);
    expect(screen.getByText("Active")).toBeInTheDocument();
  });

  it("supports outline variant", () => {
    render(<Badge variant="outline">Gemini 2.5 Flash</Badge>);
    expect(screen.getByText("Gemini 2.5 Flash")).toHaveClass("border");
  });
});
