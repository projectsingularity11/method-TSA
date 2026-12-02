import Link from "next/link";
import { ArrowRight } from "lucide-react";
export default function NotFound() {
  return (
    <div className="container page">
      <header className="page-intro">
        <h1>Page unavailable</h1>
        <p>
          This address does not match a lesson, experiment, or other Method
          page.
        </p>
      </header>
      <div className="actions">
        <Link className="button button-accent" href="/">
          Go home <ArrowRight size={16} />
        </Link>
        <Link className="button" href="/learn/">
          Open curriculum
        </Link>
      </div>
    </div>
  );
}
