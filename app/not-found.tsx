import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-ivory-50 flex flex-col items-center justify-center text-center px-6">
      <p className="font-mono text-bronze-400 text-[10px] tracking-[0.3em] uppercase mb-4">404 — Page Not Found</p>
      <h1 className="font-display text-charcoal-900 text-7xl font-light mb-4">Oops.</h1>
      <p className="font-body text-charcoal-500 text-base mb-10">The page you're looking for doesn't exist.</p>
      <Link href="/" className="border border-bronze-400 text-bronze-500 hover:bg-bronze-500 hover:text-ivory-50 font-body text-[11px] tracking-[0.18em] uppercase px-7 py-3.5 transition-all duration-300">
        Back to Home
      </Link>
    </div>
  );
}
