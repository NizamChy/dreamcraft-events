import { Link } from "react-router-dom";
import { EVENTS, priceRange } from "./events";

/** The price list, read like a menu card. */
export const EventList = () => (
  <ul className="grid gap-x-14 lg:grid-cols-2">
    {EVENTS.map((event) => (
      <li key={event.id} className="border-b border-muted">
        <Link
          to={`/service/${event.id}`}
          className="group flex items-center gap-4 rounded-lg py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:gap-6"
        >
          <img
            src={event.image}
            alt=""
            loading="lazy"
            width={112}
            height={112}
            className="h-20 w-20 shrink-0 rounded-[0_70%_0_70%] object-cover transition-[border-radius] duration-300 group-hover:rounded-[70%_0_70%_0] sm:h-28 sm:w-28"
          />
          <span className="min-w-0 flex-1">
            <span className="flex flex-wrap items-baseline justify-between gap-x-4">
              <span className="text-lg font-bold group-hover:text-magenta sm:text-xl">{event.name}</span>
              <span className="font-semibold tabular-nums text-magenta">{priceRange(event)}</span>
            </span>
            <span className="mt-1 block text-muted-foreground">{event.summary}</span>
          </span>
        </Link>
      </li>
    ))}
  </ul>
);
