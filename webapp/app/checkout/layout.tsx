import type { Metadata } from "next";
import { RequireProfile } from "@/components/RequireProfile";

export const metadata: Metadata = { title: "Checkout | B2Greens", robots: { index: false, follow: false } };

export default function CheckoutLayout({ children }: { children: React.ReactNode }) {
  return <RequireProfile>{children}</RequireProfile>;
}
