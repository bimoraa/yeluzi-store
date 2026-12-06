"use client";

import { createElement as create_element } from "react";
import type { ReactNode } from "react";
import {
  AnimatePresence as animate_presence,
  motion,
} from "motion/react";

type swap_slot_properties = {
  active      : boolean;
  class_name? : string;
  primary     : ReactNode;
  secondary   : ReactNode;
};

/**
 * @description Cross-fades two reusable content states in the same layout slot.
 * @param properties The primary content, secondary content, class, and state.
 * @returns A stable animated content slot.
 */
export function __swap_slot({
  active,
  class_name = "",
  primary,
  secondary,
}: swap_slot_properties) {

  const class_names       = ["swap_slot relative inline-grid", class_name]
    .filter(Boolean)
    .join(" ");
  const active_item       = active ? "secondary" : "primary";
  const motion_properties = {
    animate      : { opacity: 1, scale: 1, y: 0 },
    className    : "swap_item [grid-area:1/1] motion-reduce:transition-none",
    "data-item"  : active_item,
    exit         : { opacity: 0, scale: 0.94, y: -4 },
    initial      : { opacity: 0, scale: 0.94, y: 4 },
    key          : active_item,
    transition   : {
      duration : 0.18,
      ease     : [0.16, 1, 0.3, 1] as const,
    },
  };

  return (
    <span className={class_names} data-state={active ? "secondary" : "primary"}>
      {create_element(
        animate_presence,
        {
          initial : false,
          mode    : "popLayout",
        },
        create_element(
          motion.span,
          motion_properties,
          active ? secondary : primary,
        ),
      )}
    </span>
  );

}
