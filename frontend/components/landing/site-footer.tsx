import Link from "next/link";

const devs = [
  {
    name: "Iygeal Enozie",
    links: [
      { label: "X", href: "https://x.com/iygeal" },
      { label: "Github", href: "https://github.com/iygeal" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/iygeal/" },
    ],
  },
  {
    name: "Loay Al-Said",
    links: [
      { label: "X", href: "https://x.com/loayalsaid1" },
      { label: "Github", href: "https://github.com/loayalsaid1" },
      { label: "LinkedIn", href: "https://linkedin.com/in/loay-alsaid" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-white/5 bg-night-950 px-4 py-14 text-fog sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-fog/70">
              Developers contact
            </h3>
            <div className="mt-5 space-y-5">
              {devs.map((dev) => (
                <div key={dev.name}>
                  <p className="font-semibold text-mist">{dev.name}</p>
                  <ul className="mt-1.5 flex gap-4 text-sm">
                    {dev.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-fog underline-offset-4 transition-colors hover:text-brand hover:underline"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-fog/70">
              GitHub Repository
            </h3>
            <Link
              href="https://github.com/loayalsaid1/RemindMe"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-block text-sm text-fog underline-offset-4 transition-colors hover:text-brand hover:underline"
            >
              github.com/loayalsaid1/RemindMe
            </Link>
          </div>
        </div>

        <div className="mt-12 border-t border-white/5 pt-6 text-center text-xs text-fog/50">
          ©2024 - built with Strikingly
        </div>
      </div>
    </footer>
  );
}
