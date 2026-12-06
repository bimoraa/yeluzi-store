"use client";

import type { ReactNode } from "react";

type action_button_properties = {
  aria_label: string;
  children: ReactNode;
  class_name?: string;
  disabled?: boolean;
  icon?: ReactNode;
  live?: "assertive" | "off" | "polite";
  on_click: () => void;
};

/**
 * @description Renders a reusable action button with an optional trailing icon.
 * @param properties The button label, content, icon, state, and click handler.
 * @returns An accessible action button.
 */
export function __action_button({
  aria_label,
  children,
  class_name = "",
  disabled   = false,
  icon,
  live       = "off",
  on_click,
}: action_button_properties) {

  return (
    <button
      className={class_name || undefined}
      type="button"
      aria-label={aria_label}
      disabled={disabled}
      onClick={on_click}
    >
      <span className="action_button_label min-w-0" aria-live={live}>
        {children}
      </span>
      {icon ? (
        <span className="action_button_icon flex shrink-0 items-center justify-center">
          {icon}
        </span>
      ) : null}
    </button>
  );

}
