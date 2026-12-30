import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import hall from "@/images/event-1.webp";
import { About } from "./About";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-10 md:py-16">
      <img
        src={hall}
        alt="A ballroom with chandeliers, set for a reception"
        className="mb-10 aspect-[16/10] w-full rounded-[0_4rem_0_4rem] object-cover md:aspect-[21/9]"
      />
      <h1 className="mb-5 text-3xl font-bold md:text-4xl">About us</h1>
      <About />
      <Button asChild className="mt-8">
        <Link to="/services">See our services</Link>
      </Button>
    </div>
  );
}
