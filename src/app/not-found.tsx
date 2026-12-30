import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 text-center space-y-4">
      <p className="font-mono text-xs uppercase tracking-widest opacity-60">
        404 // FRAME NOT FOUND
      </p>
      <h1 className="font-display text-4xl font-extrabold">
        Out of Frame
      </h1>
      <Link
        href="/"
        className="h-10 px-5 rounded-lg bg-[#121110] text-[#f2efe9] text-xs font-bold inline-flex items-center"
      >
        Back to Portfolio
      </Link>
    </main>
  );
}

