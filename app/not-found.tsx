import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-[900px] flex-col items-center justify-center px-6 text-center">
      <p className="spec-number text-ink/60">Error № 404</p>
      <h1 className="mt-6 font-display text-7xl leading-[0.95] tracking-tight lg:text-9xl">
        Not in <span className="serif-italic">stock.</span>
      </h1>
      <p className="mt-8 max-w-md text-pretty text-ink/70">
        The page you're looking for isn't on our shelves. Check the label, or
        head back to the front of the shop.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Link
          href="/"
          className="bg-ink px-8 py-4 text-sm uppercase tracking-[0.2em] text-cream hover:bg-sage-700"
        >
          Return home →
        </Link>
        <Link
          href="/products"
          className="link-underline text-sm uppercase tracking-[0.2em]"
        >
          Browse the apothecary
        </Link>
      </div>
    </div>
  );
}
