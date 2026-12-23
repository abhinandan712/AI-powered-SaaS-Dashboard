import { describe, expect, it } from "vitest";
import { cn, formatCurrency, formatNumber } from "@/lib/utils";

describe("Utility helpers", () => {
  it("merges Tailwind class names properly", () => {
    expect(cn("px-2 py-1", "px-4")).toBe("py-1 px-4");
  });

  it("formats currency values", () => {
    expect(formatCurrency(148420)).toBe("$148,420");
    expect(formatCurrency(148420, true)).toBe("$148.4K");
  });

  it("formats numbers cleanly", () => {
    expect(formatNumber(142540)).toBe("142,540");
    expect(formatNumber(142540, true)).toBe("142.5K");
  });
});
