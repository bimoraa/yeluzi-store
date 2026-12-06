import next_image from "next/image";
import { createElement as create_element } from "react";

type product_card_properties = {
  alt        : string;
  badge?     : string;
  class_name?: string;
  image      : string;
  priority?  : boolean;
  sizes?     : string;
  subtitle   : string;
  title      : string;
};

/**
 * @description Renders a reusable compact product card.
 * @param properties The product image, title, subtitle, badge, class, and alt text.
 * @returns A compact product preview.
 */
export function __product_card({
  alt,
  badge,
  class_name = "",
  image,
  priority = false,
  sizes    = "360px",
  subtitle,
  title,
}: product_card_properties) {

  const class_names = [
    "group relative mt-8 overflow-hidden rounded-[1.5rem] border border-hairline bg-shell-raised p-[0.72rem_0.72rem_0]",
    "max-[1180px]:mt-0 max-[820px]:order-1 max-[820px]:grid max-[820px]:grid-cols-[8.25rem_minmax(0,1fr)] max-[820px]:gap-x-[0.4rem] max-[820px]:p-[0.55rem]",
    class_name,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <article className={class_names}>
      <div className="relative h-[clamp(12rem,13.67vw,17.5rem)] overflow-hidden rounded-2xl max-[820px]:h-[8.5rem] max-[820px]:rounded-[0.85rem]">
        {create_element(next_image, {
          alt,
          className : "object-cover object-[50%_10%] scale-[1.02] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]",
          fill      : true,
          priority,
          sizes,
          src       : image,
        })}
      </div>
      {badge ? (
        <span className="absolute top-[1.72rem] right-[1.72rem] z-[1] rounded-full bg-[rgba(255,253,248,0.94)] px-4 py-[0.7rem] text-[0.68rem] tracking-[0.12em] uppercase max-[820px]:top-3 max-[820px]:right-3 max-[820px]:px-[0.65rem] max-[820px]:py-[0.52rem] max-[820px]:text-[0.54rem]">
          {badge}
        </span>
      ) : null}
      <div className="flex flex-col gap-[0.45rem] p-[1.5rem_1.3rem_1.65rem] max-[820px]:justify-center max-[820px]:p-4">
        <strong className="text-[1.08rem] max-[820px]:text-base">{title}</strong>
        <span className="text-[0.9rem] text-ink-secondary">{subtitle}</span>
      </div>
    </article>
  );

}
