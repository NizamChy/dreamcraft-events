import { Button } from "@/components/ui/button";
import { EnquiryForm } from "@/features/enquiry/EnquiryForm";
import { EventList } from "@/features/events/EventList";
import hall from "@/images/event-1.webp";
import stage from "@/images/event-4.webp";
import garden from "@/images/event-6.webp";
import lights from "@/images/event-7.webp";
import { About } from "./About";
import { PetalWheel } from "./PetalWheel";

const GALLERY = [
  { src: hall, alt: "A ballroom with chandeliers and purple light", className: "md:col-span-2" },
  { src: lights, alt: "White roses on a table in front of string lights", className: "" },
  { src: garden, alt: "A garden aisle covered in petals", className: "" },
  { src: stage, alt: "Long tables beside a white aisle and a stage", className: "md:col-span-2" },
];

export default function HomePage() {
  return (
    <>
      <section className="overflow-hidden bg-plum text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-6 px-5 pb-14 pt-8 lg:grid-cols-[1fr_1.1fr] lg:py-12">
          <div>
            <h1 className="font-script text-5xl leading-[1.1] sm:text-6xl xl:text-7xl">
              Turning dreams into unforgettable moments
            </h1>
            <p className="mt-5 max-w-md text-lg text-white/80">
              Tell us the occasion. We find the venue, dress it, feed everyone and keep the day running.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild className="bg-white text-plum hover:bg-magenta-light">
                <a href="#enquiry">Plan your event</a>
              </Button>
              <Button asChild variant="outline" className="border-white/50 bg-transparent hover:bg-white/10">
                <a href="#prices">See prices</a>
              </Button>
            </div>
          </div>
          <PetalWheel />
        </div>
      </section>

      <section id="prices" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-14 md:py-20">
        <h2 className="mb-4 text-3xl font-bold md:text-4xl">What we plan, and what it costs</h2>
        <EventList />
      </section>

      <section aria-label="Settings" className="mx-auto grid max-w-6xl gap-4 px-5 md:grid-cols-3">
        {GALLERY.map(({ src, alt, className }) => (
          <img
            key={src}
            src={src}
            alt={alt}
            loading="lazy"
            className={`h-56 w-full rounded-[0_3rem_0_3rem] object-cover md:h-80 ${className}`}
          />
        ))}
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 md:py-20">
        <h2 className="mb-5 text-3xl font-bold md:text-4xl">About us</h2>
        <About />
      </section>

      <section id="enquiry" className="scroll-mt-16 bg-mist">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 md:grid-cols-[1fr_1.4fr] md:py-20">
          <div>
            <h2 className="text-3xl font-bold md:text-4xl">Plan your event</h2>
            <p className="mt-4 max-w-sm text-lg text-muted-foreground">
              A rough idea is enough to start. If you know the date and the number of guests, add them.
            </p>
          </div>
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}
