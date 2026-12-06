"use client";

import type { ReactNode } from "react";
import { MotionConfig }   from "motion/react";

type motion_provider_properties = {
  children : ReactNode;
};

/**
 * @description Provides shared accessible defaults for storefront motion.
 * @param properties The application content rendered inside Motion.
 * @returns The configured Motion context.
 */
export function __motion_provider({
  children,
}: motion_provider_properties) {

  return (
    <MotionConfig reducedMotion="user">
      {children}
    </MotionConfig>
  );

}
