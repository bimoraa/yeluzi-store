import next_image                         from "next/image";
import { createElement as create_element } from "react";

type brand_lockup_properties = {
  class_name?: string;
  compact?: boolean;
};

/**
 * @description Renders the shared Yeluzi brand mark and wordmark.
 * @param properties The optional class and compact presentation state.
 * @returns A linked Yeluzi brand lockup.
 */
export function __brand_lockup({
  class_name = "",
  compact    = false,
}: brand_lockup_properties) {

  const class_names = [
    "brand flex min-h-11 min-w-11 flex-col items-center gap-[0.32rem] max-[820px]:gap-0 max-[820px]:text-[#111]",
    class_name,
    compact ? "is_compact" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <a className={class_names} href="/" aria-label="Yeluzi Clothing">
      {create_element(next_image, {
        alt         : "",
        className   : "brand_mark h-[clamp(1.8rem,1.66vw,2.12rem)] w-auto object-contain [filter:brightness(0)_saturate(100%)] max-[820px]:hidden",
        height      : 34,
        priority    : true,
        src         : "/assets/brand/mark.svg",
        unoptimized : true,
        width       : 28,
      })}
      <span className="brand_caption ml-[0.48em] text-[0.62rem] tracking-[0.48em] max-[820px]:hidden">
        YELUZI
      </span>
      <span className="mobile_brand_name hidden max-[820px]:block max-[820px]:font-sans max-[820px]:text-[clamp(2rem,7.42vw,2.625rem)] max-[820px]:leading-none max-[820px]:font-semibold max-[820px]:tracking-[-0.055em]">
        Yeluzi
      </span>
    </a>
  );

}
