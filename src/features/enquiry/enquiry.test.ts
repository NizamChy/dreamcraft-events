import { expect, test } from "vitest";
import { ENQUIRY_EMAIL, enquiryLink, enquirySchema, localDay } from "./enquiry";

const valid = { occasion: "Weddings", date: "", guests: "", name: "Rahim", message: "" };
const accepts = (change: object) => enquirySchema.safeParse({ ...valid, ...change }).success;

test("only the occasion and the name are needed", () => {
  expect(accepts({})).toBe(true);
  expect(accepts({ name: "  " })).toBe(false);
  expect(accepts({ occasion: "" })).toBe(false);
});

test("today is allowed and yesterday is not", () => {
  const day = 24 * 60 * 60 * 1000;
  expect(accepts({ date: localDay(new Date()) })).toBe(true);
  expect(accepts({ date: localDay(new Date(Date.now() - 2 * day)) })).toBe(false);
});

test.each(["0", "-5", "ten", "1.5"])("%s is not a number of guests", (guests) => {
  expect(accepts({ guests })).toBe(false);
});

test("the email carries every answer, with its special characters intact", () => {
  const link = new URL(
    enquiryLink({
      occasion: "Weddings",
      date: "2027-03-05",
      guests: "80",
      name: "Rahim & Co",
      message: "Beach?\nসমুদ্র",
    }),
  );
  expect(link.pathname).toBe(ENQUIRY_EMAIL);
  expect(link.searchParams.get("subject")).toBe("Event enquiry: Weddings");
  expect(link.searchParams.get("body")).toBe(
    "Occasion: Weddings\r\nDate: 2027-03-05\r\nGuests: 80\r\n\r\nBeach?\nসমুদ্র\r\n\r\nRahim & Co",
  );
});

test("answers left empty are left out of the email", () => {
  const body = new URL(enquiryLink(valid)).searchParams.get("body");
  expect(body).toBe("Occasion: Weddings\r\n\r\nRahim");
});
