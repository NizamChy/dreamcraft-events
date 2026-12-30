import { ENQUIRY_EMAIL } from "@/features/enquiry/enquiry";

export const Footer = () => (
  <footer className="bg-plum text-white">
    <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8">
      <p className="font-script text-2xl">DreamCraft Events</p>
      <a href={`mailto:${ENQUIRY_EMAIL}`} className="underline underline-offset-4">
        {ENQUIRY_EMAIL}
      </a>
      <p className="text-sm text-white/70">&copy; {new Date().getFullYear()} Nizam Chowdhury</p>
    </div>
  </footer>
);
