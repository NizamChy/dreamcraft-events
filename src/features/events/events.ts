import anniversary from "@/images/event-3.webp";
import birthday from "@/images/event-5.webp";
import engagement from "@/images/event-9.webp";
import retirement from "@/images/event-8.webp";
import wedding from "@/images/event-2.webp";

export interface EventType {
  id: number;
  name: string;
  image: string;
  /** Where the subject sits in the photo, when it is not in the middle, and how far to zoom in on it. */
  focus?: { y: number; zoom: number };
  priceFrom: number;
  priceTo: number;
  summary: string;
  details: string;
}

export const EVENTS: EventType[] = [
  {
    id: 1,
    name: "Weddings",
    image: wedding,
    priceFrom: 5000,
    priceTo: 15000,
    summary: "Elegant and memorable weddings tailored to your dreams.",
    details:
      "Our wedding services include venue selection, decor, catering, entertainment, and more. We ensure your special day is stress-free and unforgettable.",
  },
  {
    id: 2,
    name: "Birthday Parties",
    image: birthday,
    priceFrom: 500,
    priceTo: 2000,
    summary: "Fun-filled birthday celebrations for all ages.",
    details:
      "We plan and execute birthday parties with themes, decorations, entertainment, and delicious cakes. Let us make your birthday a blast!",
  },
  {
    id: 3,
    name: "Engagement Parties",
    image: engagement,
    priceFrom: 800,
    priceTo: 3000,
    summary: "Joyous engagement parties for the newly engaged couple.",
    details:
      "Our engagement party services include venue selection, decorations, engagement photo sessions, and more. Start your journey to forever with style.",
  },
  {
    id: 4,
    name: "Anniversaries",
    image: anniversary,
    priceFrom: 1000,
    priceTo: 5000,
    summary: "Romantic and heartfelt anniversary celebrations.",
    details:
      "Celebrate your love with our anniversary services, featuring romantic venues, candlelit dinners, and personalized touches to make your day unforgettable.",
  },
  {
    id: 5,
    name: "Retirement Parties",
    image: retirement,
    priceFrom: 600,
    priceTo: 2500,
    summary: "Farewell celebrations for a well-deserved retirement.",
    details:
      "Honor the retiree with a memorable party. We handle venue setup, speeches, entertainment, and everything you need to bid farewell in style.",
  },
  {
    id: 6,
    name: "Baby Showers",
    image: "https://i.ibb.co/QbXL06H/babyshower.png",
    focus: { y: 0.32, zoom: 1.7 },
    priceFrom: 400,
    priceTo: 1500,
    summary: "Sweet and welcoming baby showers for expecting parents.",
    details:
      "We plan baby showers with cute themes, decorations, baby games, and refreshments. Create lasting memories as you welcome your new addition.",
  },
];

export const findEvent = (id: string | null | undefined) => EVENTS.find((event) => String(event.id) === id);

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export const priceRange = ({ priceFrom, priceTo }: Pick<EventType, "priceFrom" | "priceTo">) =>
  `${usd.format(priceFrom)} – ${usd.format(priceTo)}`;
