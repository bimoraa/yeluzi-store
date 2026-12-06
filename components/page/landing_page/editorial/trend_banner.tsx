import next_image                          from "next/image";
import { createElement as create_element } from "react";

import type { trend_story } from "@/components/page/landing_page/editorial/construction_story";
import { __solar_icon }     from "@/components/ui/solar_icon";

type trend_banner_properties = {
  story : trend_story;
};

/**
 * @description Renders a single editorial trend card with background photo and action pill.
 */
export function __trend_banner({ story }: trend_banner_properties) {

  return (
    <article className="group relative flex min-h-[28rem] flex-col justify-between overflow-hidden rounded-2xl bg-editorial-ink p-7 text-editorial-paper">
      {create_element(next_image, {
        alt       : story.alt,
        className : "object-cover opacity-80 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]",
        fill      : true,
        sizes     : "(max-width: 820px) 100vw, 33vw",
        src       : story.image,
      })}
      <div className="relative z-10 flex items-end justify-between gap-4">
        <h3 className="m-0 max-w-[12ch] text-[clamp(2rem,3vw,3.1rem)] leading-[0.95] font-medium tracking-[-0.03em]">
          {story.title}
        </h3>
        <a
          className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-editorial-paper text-editorial-ink transition-transform duration-200 group-hover:translate-x-0.5"
          href="#editorial_products"
          aria-label={story.title}
        >
          {create_element(__solar_icon, { name : "arrow_right", size : 16 })}
        </a>
      </div>
    </article>
  );

}
