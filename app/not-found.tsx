import { createElement as create_element } from "react";

import { __not_found_page } from "@/components/page/not_found_page/not_found_page";

/**
 * @description Renders the App Router 404 route.
 */
export default function __not_found() {

  return create_element(__not_found_page);

}
