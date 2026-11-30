import { Lightbulb, Rocket } from "lucide-react";

const blocks = [
  {
    icon: Lightbulb,
    title: "The Idea",
    body: "What inspired the project: I always wanted to help others improve. and for me with many ups and downs in life. failures and success, big dreams. some personal issues coming and going. Reminders have been a great help to me, so I've always kept a template for planning and journaling, including a section for reminders in the form of images or text to check every day.",
  },
  {
    icon: Rocket,
    title: "Starting point",
    body: "Then with the first change as the portfolio project for the foundations section in the software engineering track at Holberton School. I thought, why not create a place for others to do the same and have a dedicated space without distractions.",
  },
];

export function WhyBuilding() {
  return (
    <section id="why-building-it" className="bg-night-900 px-4 py-20 sm:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
        <p className="text-center text-sm font-semibold uppercase tracking-[0.2em] text-brand">
          The story
        </p>
        <h2 className="mx-auto mt-3 max-w-xl text-center text-3xl font-bold tracking-tight text-mist md:text-4xl">
          Why building RemindMe
        </h2>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {blocks.map((block) => (
            <figure
              key={block.title}
              className="rounded-2xl border border-line bg-night-850/60 p-8 backdrop-blur transition-colors hover:border-brand/30"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand/10 text-brand">
                  <block.icon className="h-5 w-5" />
                </div>
                <figcaption className="text-lg font-semibold text-mist">
                  {block.title}
                </figcaption>
              </div>
              <blockquote className="mt-4 leading-relaxed text-fog">
                {block.body}
              </blockquote>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
