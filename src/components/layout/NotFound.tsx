import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export const NotFound = () => (
  <div className="flex min-h-[60vh] flex-col items-center justify-center gap-5 px-5 text-center">
    <h1 className="text-3xl font-bold">This page does not exist</h1>
    <p className="text-muted-foreground">The address may be old or mistyped.</p>
    <Button asChild>
      <Link to="/">Go to the home page</Link>
    </Button>
  </div>
);
