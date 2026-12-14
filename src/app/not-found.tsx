import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap grid min-h-[60vh] place-items-center py-24 text-center">
      <div>
        <p className="eyebrow justify-center">404</p>
        <h1 className="h-section mt-3">This path leads nowhere — yet.</h1>
        <p className="lede mt-4">The page you were looking for doesn&apos;t exist.</p>
        <Link href="/" className="btn-primary mt-8">Back to home</Link>
      </div>
    </section>
  );
}
