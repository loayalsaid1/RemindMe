import { HelpCircle, BellRing } from "lucide-react";

type Card =
  | { icon: typeof HelpCircle; title: string; body: string[] }
  | { icon: typeof HelpCircle; title: string; list: string[] };

const cards: Card[] = [
  {
    icon: HelpCircle,
    title: "Quick question",
    body: [
      "How many times have you thought, ‘If only I remembered that quote, fact, or piece of advice, my day would have been better’? Maybe you would have handled a situation more effectively, felt more motivated, or simply lived a more productive day.",
      "We’ve all been there , wishing we had something to remind us of the wisdom and motivations we’ve encountered in life.",
    ],
  },
  {
    icon: BellRing,
    title: "Reminder",
    list: [
      "RemindMe is for you and all about you .",
      "Not a social media app; Focus on improving your day and life with personal reminders.",
      "While you can, You don’t have to check others reminders, ….",
      "Minimal Time Commitment : Just 2-5 minutes every morning to check your reminders and keep your streak going.",
    ],
  },
];

export function WorthIt() {
  return (
    <section id="worth-it" className="bg-night-900 px-4 py-20 sm:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
        <p className="text-center text-sm font-semibold uppercase tracking-[0.2em] text-brand">
          Worth it?
        </p>
        <h2 className="mx-auto mt-3 max-w-2xl text-center text-3xl font-bold tracking-tight text-mist md:text-4xl">
          Wondering…How it may help you?
        </h2>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {cards.map((card) => (
            <div
              key={card.title}
              className="group rounded-2xl border border-line bg-night-850/60 p-8 backdrop-blur transition-colors hover:border-brand/30"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand/10 text-brand transition-colors group-hover:bg-brand/15">
                <card.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-mist">{card.title}</h3>
              {"body" in card ? (
                <div className="mt-4 space-y-4 leading-relaxed text-fog">
                  {card.body.map((p) => (
                    <p key={p.slice(0, 40)}>{p}</p>
                  ))}
                </div>
              ) : (
                <ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed text-fog">
                  {card.list.map((item) => (
                    <li key={item.slice(0, 40)}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
