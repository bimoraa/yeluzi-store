import { createElement as create_element } from "react";

import {
  __solar_icon,
  type solar_icon_name,
  type solar_icon_weight,
} from "@/components/ui/solar_icon";

type icon_button_properties = {
  active?: boolean;
  class_name?: string;
  icon: solar_icon_name;
  label: string;
  on_click?: () => void;
  pressed?: boolean;
  size?: number;
  weight?: solar_icon_weight;
};

/**
 * @description Renders a reusable accessible icon button.
 * @param properties The icon, label, state, size, and click handler.
 * @returns An icon-only button.
 */
export function __icon_button({
  active     = false,
  class_name = "",
  icon,
  label,
  on_click,
  pressed,
  size       = 20,
  weight     = "Linear",
}: icon_button_properties) {

  const class_names = [class_name, active ? "active" : ""]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      className={class_names || undefined}
      type="button"
      aria-label={label}
      aria-pressed={pressed}
      onClick={on_click}
    >
      {create_element(__solar_icon, { name: icon, size, weight })}
    </button>
  );

}
