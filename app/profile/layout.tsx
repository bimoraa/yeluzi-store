import type { Metadata }                   from "next";
import { createElement as create_element } from "react";

import { __profile_shell }    from "@/components/page/profile_page/profile_shell";
import { __profile_provider } from "@/components/page/profile_page/profile_state";

export const metadata: Metadata = {
  description : "Kelola profil, pesanan, produk tersimpan, dan alamat pelanggan Yeluzi.",
  title       : {
    default  : "Profil | Yeluzi Clothing",
    template : "%s | Yeluzi Clothing",
  },
};

/**
 * @description Provides the shared session state and editorial shell for profile routes.
 * @param properties The active nested profile page.
 * @returns The persistent customer profile layout.
 */
export default function __profile_layout({
  children,
}: Readonly<{
  children : React.ReactNode;
}>) {

  return create_element(__profile_provider, {
    children : create_element(__profile_shell, { children }),
  });

}
