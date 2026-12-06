import type { Metadata }                   from "next";
import { createElement as create_element } from "react";

import { __profile_saved } from "@/components/page/profile_page/profile_saved";

export const metadata: Metadata = {
  description : "Lihat dan kelola produk Yeluzi yang tersimpan.",
  title       : "Produk tersimpan",
};

/**
 * @description Renders the saved-products route.
 * @returns The session-only saved-products panel.
 */
export default function __profile_saved_page() {

  return create_element(__profile_saved);

}
