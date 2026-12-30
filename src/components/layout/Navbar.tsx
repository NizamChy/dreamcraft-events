import { Link, NavLink } from "react-router-dom";
import { toast } from "sonner";
import { useAuth } from "@/features/auth/useAuth";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";

const linkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    "rounded px-1 py-2 underline-offset-8 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-magenta-light",
    isActive && "underline decoration-magenta-light decoration-2",
  );

export const Navbar = () => {
  const { user, loading, logOut } = useAuth();

  const signOut = () =>
    logOut()
      .then(() => toast.success("Signed out"))
      .catch(() => toast.error("Could not sign out. Please try again."));

  return (
    <header className="bg-plum text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-5 py-3">
        <Link
          to="/"
          className="flex items-center gap-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-magenta-light"
        >
          <Logo />
          <span className="font-script text-2xl sm:text-3xl">DreamCraft Events</span>
        </Link>
        <nav
          className="flex w-full flex-wrap justify-between gap-x-3 text-[15px] font-semibold sm:w-auto sm:gap-x-5 sm:text-base"
          aria-label="Main"
        >
          <NavLink to="/" className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/services" className={linkClass}>
            Services
          </NavLink>
          <NavLink to="/about" className={linkClass}>
            About
          </NavLink>
          {user ? (
            <button type="button" onClick={signOut} className={linkClass({ isActive: false })}>
              Sign out
            </button>
          ) : (
            <NavLink to="/signin" className={cn(linkClass({ isActive: false }), loading && "invisible")}>
              Sign in
            </NavLink>
          )}
        </nav>
      </div>
    </header>
  );
};
