import type { Metadata }                   from "next";
import { createElement as create_element } from "react";

import { __profile_orders } from "@/components/page/profile_page/profile_orders";

export const metadata: Metadata = {
  description : "Lihat riwayat dan status pesanan pelanggan Yeluzi.",
  title       : "Pesanan",
};

/**
 * @description Renders the customer order history route.
 * @returns The order status and details panel.
 */
export default function __profile_orders_page() {

  return create_element(__profile_orders);

}
