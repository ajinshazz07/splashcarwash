import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-24">
      <h1 className="display text-5xl">This page washed away.</h1>
      <p className="mt-4 text-lg text-ink-soft">The link may be old. Start again from the home page.</p>
      <Link href="/" className="btn btn-wax mt-8">Go to the home page</Link>
    </section>
  );
}
