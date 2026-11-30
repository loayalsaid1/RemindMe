import { LandingNav } from "./landing-nav";
import { Hero } from "./hero";
import { WorthIt } from "./worth-it";
import { Features } from "./features";
import { WhyBuilding } from "./why";
import { TryNow } from "./try-now";
import { SiteFooter } from "./site-footer";

export function LandingPage() {
  return (
    <div className="min-h-dvh bg-night-950 font-sans text-mist antialiased">
      <LandingNav />
      <main>
        <Hero />
        <WorthIt />
        <Features />
        <WhyBuilding />
        <TryNow />
      </main>
      <SiteFooter />
    </div>
  );
}
