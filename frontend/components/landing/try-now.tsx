import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function TryNow() {
  return (
    <section id="try-now" className="bg-night-950 px-4 py-20 sm:px-6 md:py-28">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-brand/20 bg-gradient-to-br from-night-850 via-night-900 to-night-850 px-6 py-16 text-center shadow-2xl shadow-brand/10 sm:px-12 md:py-20">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-brand/15 blur-[100px]"
        />
        <div className="relative">
          <h2 className="text-3xl font-bold tracking-tight text-mist md:text-5xl">
            Try RemindMe Now
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-fog">
            Make RemindMe your daily Companion. Forever free.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="rounded-full px-8 text-base shadow-lg shadow-brand/25"
            >
              <Link href="/register">
                Sign Up
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-full border-white/15 bg-white/5 px-8 text-base text-mist hover:bg-white/10 hover:text-mist"
            >
              <Link href="/login">Log In</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
