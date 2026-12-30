import { Link, useLocation, useParams } from "react-router-dom";
import { NotFound } from "@/components/layout/NotFound";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/features/auth/useAuth";
import { EnquiryForm } from "@/features/enquiry/EnquiryForm";
import { findEvent, priceRange } from "./events";

export default function EventPage() {
  const { id } = useParams();
  const { user, loading } = useAuth();
  const { pathname } = useLocation();
  const event = findEvent(id);

  if (!event) return <NotFound />;

  return (
    <div className="mx-auto max-w-6xl px-5 py-10 md:py-16">
      <div className="grid items-center gap-8 md:grid-cols-2 md:gap-14">
        <img
          src={event.image}
          alt=""
          className="aspect-[4/3] w-full rounded-[0_35%_0_35%] object-cover"
          width={1000}
          height={750}
        />
        <div>
          <h1 className="text-3xl font-bold md:text-5xl">{event.name}</h1>
          <p className="mt-3 text-xl font-semibold tabular-nums text-magenta">{priceRange(event)}</p>
          <p className="mt-4 text-lg">{event.summary}</p>
          {user ? (
            <p className="mt-4 leading-relaxed text-muted-foreground">{event.details}</p>
          ) : (
            !loading && (
              <div className="mt-6 rounded-[0_2rem_0_2rem] bg-mist p-5">
                <p>Sign in to see what we include for this occasion.</p>
                <Button asChild className="mt-4">
                  <Link to="/signin" state={pathname}>
                    Sign in
                  </Link>
                </Button>
              </div>
            )
          )}
        </div>
      </div>
      <section className="mx-auto mt-16 max-w-2xl">
        <h2 className="mb-5 text-2xl font-bold md:text-3xl">Ask about your date</h2>
        <EnquiryForm key={event.id} occasion={event.name} />
      </section>
    </div>
  );
}
