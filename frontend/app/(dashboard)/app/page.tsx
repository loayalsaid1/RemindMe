import type { Metadata } from "next";
import { HomeWall } from "@/components/reminders/home-wall";

export const metadata: Metadata = {
  title: "My Reminders",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <HomeWall />;
}
