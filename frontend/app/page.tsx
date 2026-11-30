import { getServerSession } from "@/lib/session";
import { HomeWall } from "@/components/reminders/home-wall";
import { LandingPage } from "@/components/landing/landing-page";

export const dynamic = "force-dynamic";

export default async function Page() {
  const session = await getServerSession();
  if (session) {
    return <HomeWall />;
  }
  return <LandingPage />;
}
