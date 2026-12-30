import { expect, test } from "vitest";
import { EVENTS, findEvent, priceRange } from "./events";

test("a price range shows one dollar sign per amount", () => {
  expect(priceRange({ priceFrom: 5000, priceTo: 15000 })).toBe("$5,000 – $15,000");
});

test("every event can be opened by its own id", () => {
  for (const event of EVENTS) expect(findEvent(String(event.id))).toBe(event);
});

test.each(["99", "", "abc", undefined, null])("the id %s opens nothing", (id) => {
  expect(findEvent(id)).toBeUndefined();
});
