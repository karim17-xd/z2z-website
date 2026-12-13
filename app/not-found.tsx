import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-ink text-paper px-4 pt-24 pb-16 z2z-grid-bg">
      <div className="max-w-xl w-full border-2 border-paper/25 bg-ink-soft p-8 sm:p-12 text-center space-y-6 z2z-shadow-red">
        <span className="inline-block bg-chaos px-3 py-1 font-mono text-xs font-bold uppercase text-ink">
          ERROR 404 // DEAD END
        </span>
        <h1 className="font-display text-5xl sm:text-6xl font-bold uppercase">
          THIS RABBIT HOLE DOESN&apos;T EXIST.
        </h1>
        <p className="text-sm sm:text-base text-paper/75">
          Either the link broke, or you wandered off the map. Good news: there is plenty
          worth reading back on the main floor.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-lime px-6 py-3 font-mono text-xs font-bold uppercase text-ink hover:bg-paper transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>BACK TO Z2Z</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
