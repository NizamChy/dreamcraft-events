import { useState } from "react";
import { Link } from "react-router-dom";
import { EVENTS, priceRange } from "@/features/events/events";

// One petal, pointing up from the middle of the wheel.
const PETAL = "M0,-112 C-124,-150 -112,-262 0,-296 C112,-262 124,-150 0,-112Z";
const RINGS = ["#f49ad2", "#2f9df4", "#f4775a", "#f49ad2", "#2f9df4", "#f4775a"];

/** The logo as a menu: each petal is one kind of event. */
export const PetalWheel = () => {
  const [active, setActive] = useState<number | null>(null);
  const event = EVENTS.find(({ id }) => id === active);

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[34rem]">
      <svg viewBox="-306 -306 612 612" className="h-full w-full" role="group" aria-label="Choose an occasion">
        {EVENTS.map(({ id, name, image, focus = { y: 0.5, zoom: 1 } }, index) => {
          const angle = (360 / EVENTS.length) * index;
          const radians = (angle * Math.PI) / 180;
          const x = Math.sin(radians) * 204;
          const y = -Math.cos(radians) * 204;
          const width = 320 * focus.zoom;
          const height = 212 * focus.zoom;
          const isActive = active === id;
          return (
            <g key={id} className="petal" style={{ animationDelay: `${index * 80}ms` }}>
              <clipPath id={`petal-${id}`}>
                <path d={PETAL} transform={`rotate(${angle})`} />
              </clipPath>
              <Link
                to={`/service/${id}`}
                aria-label={name}
                className="group outline-none"
                onMouseEnter={() => setActive(id)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(id)}
                onBlur={() => setActive(null)}
              >
                <image
                  href={image}
                  x={x - width / 2}
                  y={y - height * focus.y}
                  width={width}
                  height={height}
                  preserveAspectRatio="xMidYMid slice"
                  clipPath={`url(#petal-${id})`}
                  className="transition-opacity duration-300"
                  opacity={active === null || isActive ? 1 : 0.45}
                />
                <path
                  d={PETAL}
                  transform={`rotate(${angle})`}
                  fill="transparent"
                  stroke={RINGS[index]}
                  strokeWidth={isActive ? 8 : 3}
                  className="transition-[stroke-width] duration-200"
                />
              </Link>
            </g>
          );
        })}
      </svg>
      <div className="pointer-events-none absolute inset-0 m-auto flex h-[34%] w-[34%] flex-col items-center justify-center text-center text-white">
        {event ? (
          <>
            <span className="text-sm font-semibold leading-tight sm:text-lg">{event.name}</span>
            <span className="mt-1 text-xs text-magenta-light sm:text-sm">{priceRange(event)}</span>
          </>
        ) : (
          <span className="text-sm leading-snug sm:text-lg">Pick a petal, pick a party</span>
        )}
      </div>
    </div>
  );
};
