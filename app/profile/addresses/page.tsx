import type { Metadata }                   from "next";
import { createElement as create_element } from "react";

import { __profile_addresses } from "@/components/page/profile_page/profile_addresses";

export const metadata: Metadata = {
  description : "Kelola alamat pengiriman pelanggan Yeluzi.",
  title       : "Alamat",
};

/**
 * @description Renders the customer address book route.
 */
export default function __profile_addresses_page() {

  return create_element(__profile_addresses);

}
