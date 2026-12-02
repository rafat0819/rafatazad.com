import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container">
      <header className="page-head">
        <h1>Page not found</h1>
        <p className="lede">That page doesn’t exist, or it moved.</p>
        <p><Link className="btn primary" href="/">Back to the home page</Link></p>
      </header>
    </div>
  );
}
