import type { Metadata } from "next";
import { RequireProfile } from "@/components/RequireProfile";

export const metadata: Metadata = { title: "Start Your Subscription | B2Greens", robots: { index: false, follow: false } };

export default function SubscribeLayout({ children }: { children: React.ReactNode }) {
  return <RequireProfile>{children}</RequireProfile>;
}
