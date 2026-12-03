import Image from "next/image";
import { Palette, Lock, MessagesSquare, Globe, Flame } from "lucide-react";
import { cn } from "@/lib/utils";

type Feature = {
  title: string;
  subtitle: string;
  body: string[];
  image: string;
  width: number;
  height: number;
  icon: typeof Palette;
  iconClassName?: string;
};

const features: Feature[] = [
  {
    title: "Flexible reminders",
    subtitle: "Flexibility at Your Fingertips 🙂",
    body: [
      "Create reminders that resonate with you—whether it's a quote, an inspiring figure, or one of your personal 'Whys.' Add images or text, and customize them with captions that make each reminder truly yours.",
    ],
    image: "/landing/632884_888506.png",
    width: 1680,
    height: 1792,
    icon: Palette,
  },
  {
    title: "Privacy control",
    subtitle: "Your Privacy, Your Choice",
    body: [
      "Your reminders are your business. Keep them private for your eyes only, or share them with the world. You're in control. Will show in Public E-Wall and others see your profile You can switch to public",
    ],
    image: "/landing/856800_91134.png",
    width: 376,
    height: 335,
    icon: Lock,
  },
  {
    title: "Insightful Connections",
    subtitle: "Discover and Share Insights",
    body: [
      "Reminders can have reflections attached to them, allowing you to explore how they resonate with you. Share your thoughts on how a reminder strikes a chord, sparks a memory, or offers a new perspective.",
      "Discover how others interpret their daily reminders, offering fresh perspectives, shared experiences, and wisdom. Build meaningful connections through thoughtful reflections and shared insights, creating a space where ideas can inspire and connect us all.",
    ],
    image: "/landing/682659_723200.jpeg",
    width: 919,
    height: 1102,
    icon: MessagesSquare,
  },
  {
    title: "Public E-Wall",
    subtitle: "Uncover New Perspectives",
    body: [
      "Curious about the ideas shaping others' days?  The public E-Wall is where you can explore reminders shared by users. (Dive into new perspectives, uncover fresh ideas, and find inspiration that resonates with your journey. Discover what drives others, and let their insights fuel your own growth.",
    ],
    image: "/landing/167556_628685.png",
    width: 364,
    height: 328,
    icon: Globe,
  },
  {
    title: "Streak system",
    subtitle: "Keep Your Streak Alive",
    body: [
      "Consistency is key to personal growth, right? With our streak feature, RemindMe keeps you motivated to check your reminders daily. Watch your streak grow as you kinda make reflection a regular habit. Keep your streak alive and see how small daily reminders can lead to big life changes.",
    ],
    image: "/landing/593752_842135.jpeg",
    width: 363,
    height: 358,
    icon: Flame,
    iconClassName: "text-lamp",
  },
];

export function Features() {
  return (
    <section id="features" className="relative bg-night-950 px-4 py-20 sm:px-6 md:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-1/3 h-[26rem] w-[26rem] rounded-full bg-brand/5 blur-[120px]"
      />
      <div className="relative mx-auto max-w-6xl">
        <p className="text-center text-sm font-semibold uppercase tracking-[0.2em] text-brand">
          Features
        </p>
        <h2 className="mx-auto mt-3 max-w-xl text-center text-3xl font-bold tracking-tight text-mist md:text-4xl">
          What does RemindMe has to offer you
        </h2>

        <div className="mt-16 space-y-24 md:space-y-32">
          {features.map((feature, i) => {
            const imageFirst = i % 2 === 0;
            return (
              <div
                key={feature.title}
                className="grid items-center gap-10 md:grid-cols-2 md:gap-16"
              >
                <div className={imageFirst ? "" : "md:order-2"}>
                  <div className="relative mx-auto max-w-sm">
                    <div
                      aria-hidden
                      className="absolute -inset-6 rounded-[2rem] bg-brand/10 blur-2xl"
                    />
                    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-night-850 p-2 shadow-2xl shadow-black/50">
                      <Image
                        src={feature.image}
                        alt={feature.title}
                        width={feature.width}
                        height={feature.height}
                        className="h-auto w-full rounded-xl"
                      />
                    </div>
                    <span className="absolute -left-3 -top-3 rounded-lg border border-white/10 bg-night-800 px-3 py-1 font-mono text-xs text-fog">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                </div>

                <div className={imageFirst ? "" : "md:order-1"}>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand/10 text-brand">
                    <feature.icon className={cn("h-5 w-5", feature.iconClassName)} />
                  </div>
                  <h3 className="mt-5 text-2xl font-bold tracking-tight text-mist md:text-3xl">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-lg font-medium text-brand">{feature.subtitle}</p>
                  <div className="mt-4 space-y-4 leading-relaxed text-fog">
                    {feature.body.map((paragraph) => (
                      <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
