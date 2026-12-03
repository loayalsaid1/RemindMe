import { redirect } from "next/navigation";
import { getServerSession } from "@/lib/session";
import { LandingPage } from "@/components/landing/landing-page";

export const dynamic = "force-dynamic";

export default async function Page() {
  const session = await getServerSession();
  if (session) {
    redirect("/app");
  }
  return <LandingPage />;
}
