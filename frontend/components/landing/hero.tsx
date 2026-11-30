import Image from "next/image";
import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { OldShotsNote } from "./old-shots-note";

const shots = [
  { src: "/landing/632884_888506.png", w: 1680, h: 1792 },
  { src: "/landing/856800_91134.png", w: 376, h: 335 },
  { src: "/landing/682659_723200.jpeg", w: 919, h: 1102 },
  { src: "/landing/167556_628685.png", w: 364, h: 328 },
  { src: "/landing/593752_842135.jpeg", w: 363, h: 358 },
];

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-night-950">
      {/* ambient glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[34rem] w-[54rem] -translate-x-1/2 rounded-full bg-brand/10 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-56 -left-40 h-[28rem] w-[28rem] rounded-full bg-teal-500/10 blur-[100px]"
      />
      {/* grid texture */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.15] [background-image:linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]"
      />

      <div className="relative mx-auto max-w-4xl px-4 pb-16 pt-32 text-center sm:px-6 md:pb-20 md:pt-40">
        <div className="mx-auto mb-8 inline-flex items-center gap-2 rounded-full border border-brand/25 bg-brand/10 px-4 py-1.5 text-sm font-medium text-brand">
          <Sparkles className="h-4 w-4" />
          Your personal E-Wall — free forever
        </div>

        <h1 className="text-4xl font-bold leading-[1.1] tracking-tight text-mist sm:text-5xl md:text-6xl">
          Everday, Refresh ideas, principles, inspirations or{" "}
          <span className="bg-gradient-to-r from-brand to-teal-300 bg-clip-text text-transparent">
            Whys
          </span>
          , you wanna live with
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-fog md:text-xl">
          Hi there 👋! Simply, Think of RemindMe as your personal E-Wall, where you can have your
          inspirations, ‘Why’s, favorite useful quotes, and even reminders for tough times.
          Refresh these in your mind every day, Finally, you can also make them public, see others’
          reflections on yours, and vice versa
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button
            asChild
            size="lg"
            className="rounded-full px-8 text-base shadow-lg shadow-brand/20"
          >
            <Link href="/register">
              Try RemindMe - It&apos;s Free Forever
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="rounded-full border-white/15 bg-white/5 px-8 text-base text-mist hover:bg-white/10 hover:text-mist"
          >
            <Link href="#features">See features</Link>
          </Button>
        </div>
      </div>

      {/* screenshot marquee */}
      <div className="relative border-y border-white/5 bg-night-900/60 py-8 marquee-paused">
        <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <div className="animate-marquee flex shrink-0 items-center gap-5 pr-5">
            {[...shots, ...shots].map((shot, i) => (
              <div
                key={`${shot.src}-${i}`}
                className="h-44 w-auto shrink-0 overflow-hidden rounded-xl border border-white/10 bg-night-850 shadow-lg shadow-black/40 sm:h-52"
              >
                <Image
                  src={shot.src}
                  alt=""
                  width={shot.w}
                  height={shot.h}
                  className="h-full w-auto object-cover"
                />
              </div>
            ))}
          </div>
        </div>
        <OldShotsNote />
      </div>
    </section>
  );
}
