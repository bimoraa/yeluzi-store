import { createElement as create_element } from "react";

import { __profile_overview } from "@/components/page/profile_page/profile_overview";

/**
 * @description Renders the customer profile overview route.
 * @returns The account summary panel.
 */
export default function __profile_page() {

  return create_element(__profile_overview);

}
