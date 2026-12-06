import next_image                          from "next/image";
import { createElement as create_element } from "react";

import type { story_chapter } from "@/components/page/landing_page/editorial/construction_story";
import { __solar_icon }       from "@/components/ui/solar_icon";

type story_chapter_properties = {
  chapter : story_chapter;
};

/**
 * @description Renders one weekly editorial card with art-directed photography.
 * @param properties The story content.
 * @returns A linked editorial card for the weekly Yeluzi edit.
 */
export function __story_chapter({
  chapter,
}: story_chapter_properties) {

  const article_class_name = chapter.id === "lead"
    ? "col-span-6 min-w-0 max-[1180px]:col-span-12 max-[820px]:col-span-1"
    : "col-span-3 min-w-0 max-[1180px]:col-span-6 max-[820px]:col-span-1";
  const image_class_name   = chapter.id === "lead"
    ? "group relative block h-[clamp(30rem,42vw,52rem)] overflow-hidden rounded-2xl bg-editorial-panel after:pointer-events-none after:absolute after:inset-0 after:content-[''] after:[background:linear-gradient(to_bottom,rgba(17,16,15,0)_55%,rgba(17,16,15,0.22)_100%)] max-[1180px]:h-[clamp(31rem,58vw,44rem)] max-[820px]:h-auto max-[820px]:aspect-[4/5.15]"
    : "group relative block h-[clamp(30rem,42vw,52rem)] overflow-hidden rounded-2xl bg-editorial-panel after:pointer-events-none after:absolute after:inset-0 after:content-[''] after:[background:linear-gradient(to_bottom,rgba(17,16,15,0)_55%,rgba(17,16,15,0.22)_100%)] max-[1180px]:h-[clamp(31rem,58vw,44rem)] max-[820px]:h-auto max-[820px]:aspect-[4/5]";
  const image_style        = chapter.id === "lead"
    ? "scale-[1.01] object-cover object-[center_52%] transition-transform duration-[720ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.045]"
    : chapter.id === "teal"
      ? "scale-[1.01] object-cover object-[center_45%] transition-transform duration-[720ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.045]"
      : "scale-[1.01] object-cover object-center transition-transform duration-[720ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.045]";

  return (
    <article
      className={article_class_name}
      data-story-chapter={chapter.id}
    >
      <a
        aria-label={`${chapter.title} Lihat koleksi.`}
        className={image_class_name}
        href="#editorial_products"
      >
        {create_element(next_image, {
          alt       : chapter.alt,
          className : image_style,
          fill      : true,
          loading   : "lazy",
          sizes     : chapter.id === "lead"
            ? "(max-width: 820px) calc(100vw - 2.5rem), 50vw"
            : "(max-width: 820px) calc(100vw - 2.5rem), 25vw",
          src       : chapter.image,
        })}

        <span className="absolute bottom-4 left-4 z-[2] flex flex-col gap-[0.45rem] [&>*]:self-start [&>*]:rounded-full [&>*]:bg-editorial-paper [&>*]:px-[0.78rem] [&>*]:py-[0.55rem] [&>*]:text-[0.68rem] [&>*]:font-medium [&>*]:tracking-[0.04em] [&>*]:text-editorial-ink">
          {chapter.date ? <small>{chapter.date}</small> : null}
          <strong>{chapter.eyebrow}</strong>
        </span>

        <span className="absolute top-4 right-4 z-[2] flex size-12 items-center justify-center rounded-full bg-editorial-paper text-editorial-ink transition-[background-color,color,transform] duration-[240ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-[10deg] group-hover:bg-editorial-ink group-hover:text-editorial-paper max-[820px]:size-11" aria-hidden="true">
          {create_element(__solar_icon, {
            name : "arrow_right_up",
            size : 20,
          })}
        </span>
      </a>

      <div className="pt-4 pb-1">
        <p className="mb-[0.6rem] text-[0.74rem] tracking-[0.08em] uppercase">{chapter.eyebrow}</p>
        <h3 className="m-0 max-w-lg text-[clamp(1.45rem,1.8vw,2.25rem)] leading-[1.02] font-[550] tracking-[-0.035em] max-[820px]:text-[1.75rem] max-[360px]:text-[1.65rem]">{chapter.title}</h3>
      </div>
    </article>
  );

}
