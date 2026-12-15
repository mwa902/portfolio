import Link from "next/link";

export default function NotFound() {
  return (
    <div className="not-found-page">
      <div className="not-found-code">404</div>
      <h1 className="not-found-title">Page Not Found</h1>
      <p className="not-found-copy">
        Looks like this page doesn&apos;t exist. Maybe it was moved or you typed the
        URL wrong.
      </p>
      <Link href="/" className="btn-primary inline-block px-8 py-3 text-base">
        ← Back to Home
      </Link>
    </div>
  );
}
