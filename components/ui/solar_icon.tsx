import {
  ArrowRightUp        as solar_arrow_right_up,
  AltArrowLeft        as solar_arrow_left,
  AltArrowRight       as solar_arrow_right,
  Bag2                as solar_bag,
  Bookmark            as solar_bookmark,
  Box                 as solar_box,
  Calendar            as solar_calendar,
  CheckCircle         as solar_check_circle,
  Delivery            as solar_delivery,
  Filter              as solar_filter,
  HamburgerMenu       as solar_hamburger_menu,
  Heart               as solar_heart,
  LinkCircle          as solar_link_circle,
  Magnifer            as solar_search,
  MapPoint            as solar_map_point,
  SendSquare          as solar_send_square,
  SettingsMinimalistic as solar_settings,
  ShareCircle         as solar_share_circle,
  Star                as solar_star,
  Tag                 as solar_tag,
  UserCircle          as solar_user_circle,
} from "@solar-icons/react/ssr";
import type { IconProps, IconWeight } from "@solar-icons/react";
import { createElement as create_element } from "react";

const __icons = {
  arrow_left    : solar_arrow_left,
  arrow_right   : solar_arrow_right,
  arrow_right_up: solar_arrow_right_up,
  bag           : solar_bag,
  bookmark      : solar_bookmark,
  box           : solar_box,
  calendar      : solar_calendar,
  check_circle  : solar_check_circle,
  delivery      : solar_delivery,
  filter        : solar_filter,
  hamburger_menu: solar_hamburger_menu,
  heart         : solar_heart,
  link_circle   : solar_link_circle,
  map_point     : solar_map_point,
  search        : solar_search,
  send_square   : solar_send_square,
  settings      : solar_settings,
  share_circle  : solar_share_circle,
  star          : solar_star,
  tag           : solar_tag,
  user_circle   : solar_user_circle,
} as const;

export type solar_icon_name = keyof typeof __icons;
export type solar_icon_weight = IconWeight;

type solar_icon_properties = {
  class_name?: string;
  name: solar_icon_name;
  size?: IconProps["size"];
  weight?: IconWeight;
};

/**
 * @description Renders a reusable icon from the official Solar Icons package.
 * @param properties The icon name, size, weight, and optional class.
 * @returns A decorative Solar icon.
 */
export function __solar_icon({
  class_name,
  name,
  size   = 20,
  weight = "Linear",
}: solar_icon_properties) {

  const icon = __icons[name];

  return create_element(icon, {
    "aria-hidden" : true,
    className     : ["solar_icon block shrink-0", class_name]
      .filter(Boolean)
      .join(" "),
    size,
    weight,
  });

}
