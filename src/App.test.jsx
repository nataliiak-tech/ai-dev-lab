import { describe, expect, it } from "vitest";
import { destinations } from "./data";

describe("destination data", () => {
  it("contains complete, accessible card content", () => {
    expect(destinations).toHaveLength(6);
    destinations.forEach((destination) => {
      expect(destination.name).toBeTruthy();
      expect(destination.alt.length).toBeGreaterThan(20);
      expect(destination.price).toBeGreaterThan(0);
      expect(destination.rating).toBeGreaterThanOrEqual(4);
    });
  });
});
