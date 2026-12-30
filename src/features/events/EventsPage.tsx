import { EventList } from "./EventList";

export default function EventsPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 md:py-16">
      <h1 className="mb-6 text-3xl font-bold md:text-4xl">What we plan, and what it costs</h1>
      <EventList />
    </div>
  );
}
