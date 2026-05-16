import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="text-center">
        <h1 className="text-7xl font-bold text-gradient-ember">404</h1>
        <p className="mt-4 text-muted-foreground">This page doesn't exist.</p>
        <Link to="/" className="mt-6 inline-flex items-center justify-center rounded-md bg-gradient-ember px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-ember">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
