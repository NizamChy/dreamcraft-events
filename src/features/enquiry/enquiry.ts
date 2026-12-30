import { z } from "zod";
import { EVENTS } from "@/features/events/events";

export const ENQUIRY_EMAIL = "nizam.chy.cs@gmail.com";

// The day in the visitor's own time zone, as a date input writes it.
export const localDay = (date: Date) =>
  [date.getFullYear(), date.getMonth() + 1, date.getDate()].map((n) => String(n).padStart(2, "0")).join("-");

export const enquirySchema = z.object({
  occasion: z.enum(
    EVENTS.map((event) => event.name),
    "Choose an occasion.",
  ),
  date: z.string().refine((day) => day === "" || day >= localDay(new Date()), "Choose a day from today on."),
  guests: z.string().regex(/^([1-9]\d{0,4})?$/, "Type a number, such as 80."),
  name: z.string().trim().min(1, "Type your name.").max(60, "Use 60 characters or fewer."),
  message: z.string().trim().max(1000, "Use 1,000 characters or fewer."),
});

export type EnquiryValues = z.infer<typeof enquirySchema>;

// The site has no server, so an enquiry leaves through the visitor's own email app.
export const enquiryLink = ({ occasion, date, guests, name, message }: EnquiryValues) => {
  const facts = [`Occasion: ${occasion}`, date && `Date: ${date}`, guests && `Guests: ${guests}`].filter(
    Boolean,
  );
  const body = [facts.join("\r\n"), message, name].filter(Boolean).join("\r\n\r\n");
  return `mailto:${ENQUIRY_EMAIL}?subject=${encodeURIComponent(`Event enquiry: ${occasion}`)}&body=${encodeURIComponent(body)}`;
};
