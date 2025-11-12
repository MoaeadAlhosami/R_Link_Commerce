import type { Metadata } from "next";
import { CartPageClient } from "@/components/cart/CartPageClient";

export const metadata: Metadata = {
  title: "Cart | Mini E-Commerce",
  description: "View and manage items in your shopping cart.",
  openGraph: {
    title: "Cart | Mini E-Commerce",
    description: "View and manage items in your shopping cart.",
    type: "website"
  }
};

export default function Page() {
  return <CartPageClient />;
}


