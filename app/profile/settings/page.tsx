import type { Metadata }                   from "next";
import { createElement as create_element } from "react";

import { __profile_settings } from "@/components/page/profile_page/profile_settings";

export const metadata: Metadata = {
  description : "Perbarui identitas dan foto profil pelanggan Yeluzi.",
  title       : "Pengaturan profil",
};

/**
 * @description Renders the customer profile settings route.
 * @returns The editable profile settings panel.
 */
export default function __profile_settings_page() {

  return create_element(__profile_settings);

}
