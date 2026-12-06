"use client";

import next_image                         from "next/image";
import { useRouter as use_router }        from "next/navigation";
import {
  createElement as create_element,
  useEffect      as use_effect,
  useRef         as use_ref,
  useState       as use_state,
} from "react";

import {
  __product_variants,
  type catalog_product,
  type detailed_catalog_product,
  type product_gallery_item,
  type product_variant_id,
} from "@/components/product/product_catalog";
import { __product_card } from "@/components/product/product_card";
import { __store_header } from "@/components/store/store_header";
import { __subpage_navigation_items } from "@/components/store/store_navigation";
import {
  __accordion,
  type accordion_item,
} from "@/components/ui/accordion";
import { __action_button } from "@/components/ui/action_button";
import { __choice_picker } from "@/components/ui/choice_picker";
import { __color_picker }  from "@/components/ui/color_picker";
import { __icon_button }   from "@/components/ui/icon_button";
import { __solar_icon }    from "@/components/ui/solar_icon";

type product_detail_properties = {
  product          : detailed_catalog_product;
  related_products : readonly catalog_product[];
};

const __confirmation_duration_ms = 1800;

/**
 * @description Renders the interactive product detail experience.
 * @param properties The detailed product and related catalog products.
 * @returns The responsive gallery, selectors, purchase controls, and reviews.
 */
export function __product_detail({
  product,
  related_products,
}: product_detail_properties) {

  const detail                                    = product.detail;
  const router                                    = use_router();
  const [active_gallery_id, set_active_gallery_id] =
    use_state(detail.gallery[0].id);
  const [is_added, set_is_added]             = use_state(false);
  const [is_saved, set_is_saved]             = use_state(false);
  const [selected_color, set_selected_color] =
    use_state<product_variant_id>(detail.default_color);
  const [selected_size, set_selected_size]   =
    use_state(detail.default_size);
  const confirmation_timer                   =
    use_ref<ReturnType<typeof setTimeout> | null>(null);
  const selected_variant                     =
    __product_variants.find((variant) => variant.id === selected_color)
    ?? __product_variants[0];
  const active_gallery_item                  =
    detail.gallery.find((item) => item.id === active_gallery_id)
    ?? detail.gallery[0];
  const size_options                         = detail.sizes.map((size) => ({
    id    : size,
    label : size,
  }));

  const accordion_items: readonly accordion_item[] = [
    {
      body  : detail.description,
      id    : "description",
      label : "Deskripsi",
    },
    {
      body  : (
        <div className="grid grid-cols-2 gap-4 pb-[1.6rem] max-[1180px]:grid-cols-1">
          {detail.shipping.map((item) => (
            <div className="flex min-h-20 items-center gap-[0.8rem] rounded-[0.9rem] bg-shell-raised p-[0.9rem]" key={item.id}>
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-ink text-shell-raised">
                {create_element(__solar_icon, {
                  name   : item.icon,
                  size   : 20,
                  weight : "Bold",
                })}
              </span>
              <span className="flex min-w-0 flex-col gap-[0.2rem]">
                <small className="text-[0.66rem] text-ink-secondary">{item.label}</small>
                <strong className="text-[0.76rem] leading-[1.35] font-semibold">{item.value}</strong>
              </span>
            </div>
          ))}
        </div>
      ),
      id    : "shipping",
      label : "Pengiriman",
    },
  ];

  function __handle_add_to_bag() {

    if (confirmation_timer.current) {
      clearTimeout(confirmation_timer.current);
    }

    set_is_added(true);
    confirmation_timer.current = setTimeout(() => {
      set_is_added(false);
      confirmation_timer.current = null;
    }, __confirmation_duration_ms);

  }

  function __handle_checkout() {

    const checkout_query = new URLSearchParams({
      ukuran : selected_size,
      warna  : selected_color,
    });

    router.push(`/products/${product.uuid}/checkout?${checkout_query}`);

  }

  use_effect(() => {

    return () => {
      if (confirmation_timer.current) {
        clearTimeout(confirmation_timer.current);
      }
    };

  }, []);

  return (
    <div
      className="min-h-dvh overflow-x-clip bg-shell [&>header:first-child]:sticky [&>header:first-child]:top-0 [&>header:first-child]:bg-navigation-surface [&>header:first-child]:opacity-100 [&>header:first-child]:filter-none [&>header:first-child]:transform-none max-[820px]:[&>header:first-child]:border-b max-[820px]:[&>header:first-child]:border-hairline"
      lang="id"
    >
      {create_element(__store_header, {
        navigation_items        : __subpage_navigation_items,
        show_product_navigation : false,
      })}

      <main className="mx-auto max-w-[112rem] px-[clamp(1.5rem,3.5vw,4.5rem)] pt-[clamp(1.5rem,2.7vw,3.5rem)] pb-[clamp(5rem,7vw,9rem)] max-[1180px]:px-6 max-[820px]:p-[1rem_1rem_4.5rem]">
        <nav className="mb-5 flex min-h-11 items-center gap-[0.55rem] text-[0.8rem] text-ink-secondary max-[820px]:mb-3" aria-label="Jejak halaman">
          <a className="inline-flex min-h-11 min-w-11 items-center text-ink transition-colors duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:text-oxblood" href="/">Beranda</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{product.name}</span>
        </nav>

        <section
          className="grid h-[clamp(39rem,49vw,54rem)] grid-cols-12 grid-rows-2 gap-3 max-[1180px]:h-[clamp(33rem,54vw,40rem)] max-[820px]:hidden"
          aria-label={`Galeri ${product.name}`}
        >
          {detail.gallery.map((item, index) => (
            <figure
              className={[
                "group relative m-0 min-h-0 overflow-hidden rounded-2xl bg-stage",
                item.id === "hero" ? "col-[1/7] row-[1/3]" : "",
                item.id === "front" ? "col-[7/10] row-[1]" : "",
                item.id === "back" ? "col-[10/13] row-[1]" : "",
                item.id === "closeup" ? "col-[7/13] row-[2]" : "",
              ].filter(Boolean).join(" ")}
              key={item.id}
            >
              {create_element(next_image, {
                alt       : item.alt,
                className : [
                  "h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.018]",
                  item.id === "front" || item.id === "back"
                    ? "object-[center_18%]"
                    : "",
                ].filter(Boolean).join(" "),
                height    : item.height,
                priority  : index === 0,
                sizes     : index === 0
                  ? "(max-width: 1180px) 52vw, 46vw"
                  : "(max-width: 1180px) 24vw, 22vw",
                src       : item.image,
                width     : item.width,
              })}
              {index === 0 ? (
                <span className="absolute top-4 right-4 rounded-full border border-[rgba(23,18,22,0.08)] bg-[rgba(255,253,248,0.92)] px-4 py-[0.72rem] text-[0.72rem] font-semibold tracking-[0.04em] text-ink">Luaran</span>
              ) : null}
            </figure>
          ))}
        </section>

        <section
          className="hidden max-[820px]:block"
          aria-label={`Pilihan gambar ${product.name}`}
        >
          <div className="relative aspect-[2/2.75] overflow-hidden rounded-[0.9rem] bg-stage">
            {create_element(next_image, {
              alt       : active_gallery_item.alt,
              className : "h-full w-full object-cover",
              height    : active_gallery_item.height,
              priority  : true,
              sizes     : "(max-width: 820px) calc(100vw - 2rem), 50vw",
              src       : active_gallery_item.image,
              width     : active_gallery_item.width,
            })}
            <span className="absolute top-4 right-4 rounded-full border border-[rgba(23,18,22,0.08)] bg-[rgba(255,253,248,0.92)] px-4 py-[0.72rem] text-[0.72rem] font-semibold tracking-[0.04em] text-ink">Luaran</span>
          </div>
          <div
            className="mt-2 grid grid-cols-4 gap-2"
            aria-label="Pilih gambar produk"
            role="group"
          >
            {detail.gallery.map((item) => (
              <button
                aria-label={`Tampilkan gambar: ${item.alt}`}
                aria-pressed={active_gallery_id === item.id}
                className={[
                  "aspect-square min-h-14 overflow-hidden rounded-[0.65rem] border-2 bg-stage p-0 transition-[border-color,transform] duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-96",
                  active_gallery_id === item.id
                    ? "border-ink"
                    : "border-transparent",
                ].join(" ")}
                key={item.id}
                onClick={() => set_active_gallery_id(item.id)}
                type="button"
              >
                {create_element(next_image, {
                  alt       : "",
                  className : "h-full w-full object-cover",
                  height    : item.height,
                  sizes     : "20vw",
                  src       : item.image,
                  width     : item.width,
                })}
              </button>
            ))}
          </div>
        </section>

        <div className="mt-3 grid grid-cols-[minmax(0,1.55fr)_minmax(24rem,1fr)] items-start gap-3 max-[1180px]:grid-cols-[minmax(0,1.35fr)_minmax(20rem,1fr)] max-[820px]:flex max-[820px]:flex-col">
          <section
            className="min-w-0 rounded-[1.25rem] border border-hairline bg-stage p-[clamp(1.5rem,2.8vw,3.5rem)] max-[1180px]:p-7 max-[820px]:rounded-[0.9rem] max-[820px]:p-[1.35rem_1rem]"
            aria-labelledby="product_detail_title"
          >
            <div className="flex items-start justify-between gap-8 max-[820px]:gap-4">
              <div>
                <h1 className="m-0 text-[clamp(2.75rem,4.2vw,5.25rem)] leading-[0.95] font-black tracking-[-0.055em] max-[1180px]:text-[clamp(2.7rem,5vw,4rem)] max-[820px]:text-[clamp(2.35rem,11vw,3.25rem)]" id="product_detail_title">{product.name}</h1>
              </div>
              {create_element(__icon_button, {
                class_name : "flex size-[3.25rem] shrink-0 items-center justify-center rounded-full border border-hairline bg-shell-raised p-0 text-oxblood transition-[background-color,color,transform] duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-oxblood hover:text-shell-raised active:scale-95 aria-pressed:bg-oxblood aria-pressed:text-shell-raised max-[820px]:size-12",
                icon       : "heart",
                label      : is_saved
                  ? `Hapus ${product.name} dari produk tersimpan`
                  : `Simpan ${product.name}`,
                on_click   : () => set_is_saved((value) => !value),
                pressed    : is_saved,
                size       : 22,
                weight     : is_saved ? "Bold" : "Linear",
              })}
            </div>

            <div className="mt-[1.2rem] flex items-center gap-[0.45rem] text-[0.88rem] text-ink-secondary [&>svg]:text-warm-accent max-[820px]:mt-[0.9rem] max-[820px]:text-[0.78rem]">
              {create_element(__solar_icon, {
                name   : "star",
                size   : 18,
                weight : "Bold",
              })}
              <span>
                {detail.rating_average} ({detail.rating_count}) ulasan terverifikasi
              </span>
            </div>

            <div className="mt-[clamp(2rem,3.4vw,4.25rem)] grid grid-cols-2 gap-[clamp(1.5rem,3vw,3.5rem)] border-t border-hairline pt-[clamp(1.5rem,2.2vw,2.75rem)] max-[1180px]:grid-cols-1 max-[820px]:mt-7 max-[820px]:gap-7 max-[820px]:pt-[1.4rem]">
              {create_element(__color_picker, {
                class_name         : "m-0 flex animate-none flex-col items-stretch gap-[0.85rem] [&>span]:text-[0.84rem] [&>span]:font-bold [&>div]:flex [&>div]:items-start [&>div]:gap-[0.45rem] max-[820px]:[&>div]:justify-between [&>div>button]:flex [&>div>button]:h-auto [&>div>button]:min-h-[4.75rem] [&>div>button]:w-[4.4rem] [&>div>button]:flex-col [&>div>button]:items-center [&>div>button]:gap-2 [&>div>button]:rounded-xl [&>div>button]:border-0 [&>div>button]:p-[0.4rem] max-[820px]:[&>div>button]:min-h-[4.9rem] max-[820px]:[&>div>button]:w-[min(4.4rem,31%)] [&>div>button>span:first-child]:size-[2.4rem] [&>div>button>span:first-child]:border-2 [&>div>button>span:first-child]:border-transparent [&>div>button>span:first-child]:shadow-[0_0_0_1px_rgba(23,18,22,0.12)] [&>div>button>span:first-child]:transition-[box-shadow,transform] [&>div>button>span:first-child]:duration-[220ms] [&>div>button>span:first-child]:ease-[cubic-bezier(0.16,1,0.3,1)] [&>div>button[aria-pressed=true]>span:first-child]:scale-[0.93] [&>div>button[aria-pressed=true]>span:first-child]:shadow-[0_0_0_2px_var(--color-stage),0_0_0_4px_var(--color-ink)] [&>div>button>span:last-child]:text-[0.7rem] [&>div>button>span:last-child]:leading-[1.1] [&>div>button>span:last-child]:text-ink-secondary [&>div>button[aria-pressed=true]>span:last-child]:font-bold [&>div>button[aria-pressed=true]>span:last-child]:text-ink",
                label              : "Warna",
                on_select          : (color) =>
                  set_selected_color(color as product_variant_id),
                options            : __product_variants,
                show_option_labels : true,
                value              : selected_color,
              })}

              {create_element(__choice_picker, {
                class_name : "flex flex-col gap-[0.85rem] [&>span]:text-[0.84rem] [&>span]:font-bold [&>div]:flex [&>div]:flex-wrap [&>div]:gap-2 max-[820px]:[&>div]:grid max-[820px]:[&>div]:grid-cols-5 [&>div>button]:flex [&>div>button]:min-h-11 [&>div>button]:min-w-14 [&>div>button]:items-center [&>div>button]:justify-center [&>div>button]:rounded-full [&>div>button]:border [&>div>button]:border-transparent [&>div>button]:bg-shell-raised [&>div>button]:px-4 [&>div>button]:py-[0.55rem] [&>div>button]:text-[0.78rem] [&>div>button]:transition-[background-color,color,transform] [&>div>button]:duration-[220ms] [&>div>button]:ease-[cubic-bezier(0.16,1,0.3,1)] [&>div>button]:hover:-translate-y-[0.1rem] [&>div>button[aria-pressed=true]]:bg-ink [&>div>button[aria-pressed=true]]:text-shell-raised max-[820px]:[&>div>button]:w-full max-[820px]:[&>div>button]:min-w-0 max-[820px]:[&>div>button]:px-[0.45rem]",
                label      : "Ukuran",
                on_select  : set_selected_size,
                options    : size_options,
                value      : selected_size,
              })}
            </div>

            {create_element(__accordion, {
              class_name   : "mt-[clamp(2rem,3vw,3.75rem)] border-t border-hairline [&>section]:border-hairline [&>section>button]:min-h-16 [&>section>button]:p-0 [&>section>button]:text-[0.95rem] [&>section>div>div>p]:max-w-[52rem] [&>section>div>div>p]:p-[0_3rem_1.6rem_0] max-[820px]:mt-[1.8rem] max-[820px]:[&>section>div>div>p]:pr-0 max-[820px]:[&>section>div>div>p]:text-[0.88rem]",
              initial_open : "description",
              items        : accordion_items,
              label        : "Informasi produk",
            })}
          </section>

          <aside className="flex min-w-0 flex-col gap-3">
            <div className="flex min-h-[8.5rem] flex-col items-stretch gap-4 rounded-[1.25rem] bg-ink p-5 text-shell-raised max-[820px]:min-h-28 max-[820px]:rounded-[0.9rem] max-[820px]:p-4">
              <div className="flex items-end justify-between gap-4">
                <span className="pb-1 text-[0.7rem] tracking-[0.08em] text-[rgba(255,253,248,0.64)] uppercase">Harga</span>
                <strong className="text-[clamp(1.55rem,2.1vw,2.45rem)] font-[inherit] tracking-[-0.035em] tabular-nums max-[820px]:text-[1.45rem]">{product.price}</strong>
              </div>
              <div className="grid grid-cols-2 gap-[0.55rem] max-[360px]:grid-cols-1">
                {create_element(__action_button, {
                  aria_label : is_added
                    ? `${product.name} sudah dimasukkan ke tas`
                    : `Masukkan ${product.name}, ukuran ${selected_size}, warna ${selected_variant.label} ke tas`,
                  children   : is_added ? "Sudah masuk tas" : "Masukkan ke tas",
                  class_name : [
                    "flex min-h-[3.25rem] w-full min-w-0 items-center justify-between gap-3 rounded-full border border-transparent px-[1.1rem] py-[0.35rem] pr-[0.45rem] text-[0.82rem] transition-[background-color,color,transform] duration-[240ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[0.1rem] hover:bg-oxblood hover:text-shell-raised [&>span:first-child]:min-w-0 [&>span:last-child]:flex [&>span:last-child]:size-[2.55rem] [&>span:last-child]:items-center [&>span:last-child]:justify-center [&>span:last-child]:rounded-full [&>span:last-child]:bg-ink [&>span:last-child]:text-shell-raised [&>span:last-child]:transition-[background-color,color,transform] [&>span:last-child]:duration-[240ms] [&>span:last-child]:ease-[cubic-bezier(0.16,1,0.3,1)] hover:[&>span:last-child]:translate-x-[0.1rem] hover:[&>span:last-child]:bg-shell-raised hover:[&>span:last-child]:text-oxblood",
                    is_added
                      ? "bg-oxblood text-shell-raised"
                      : "bg-shell-raised text-ink",
                  ].join(" "),
                  icon       : create_element(__solar_icon, {
                    name : is_added ? "check_circle" : "arrow_right",
                    size : 20,
                  }),
                  live       : "polite",
                  on_click   : __handle_add_to_bag,
                })}
                {create_element(__action_button, {
                  aria_label : `Checkout ${product.name}, ukuran ${selected_size}, warna ${selected_variant.label}`,
                  children   : "Checkout",
                  class_name : "flex min-h-[3.25rem] w-full min-w-0 items-center justify-between gap-3 rounded-full border border-transparent bg-oxblood px-[1.1rem] py-[0.35rem] pr-[0.45rem] text-[0.82rem] text-shell-raised transition-[background-color,color,transform] duration-[240ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[0.1rem] hover:bg-shell-raised hover:text-oxblood [&>span:first-child]:min-w-0 [&>span:last-child]:flex [&>span:last-child]:size-[2.55rem] [&>span:last-child]:items-center [&>span:last-child]:justify-center [&>span:last-child]:rounded-full [&>span:last-child]:bg-ink [&>span:last-child]:text-shell-raised [&>span:last-child]:transition-[background-color,color,transform] [&>span:last-child]:duration-[240ms] [&>span:last-child]:ease-[cubic-bezier(0.16,1,0.3,1)] hover:[&>span:last-child]:translate-x-[0.1rem] hover:[&>span:last-child]:bg-shell-raised hover:[&>span:last-child]:text-oxblood",
                  icon       : create_element(__solar_icon, {
                    name : "arrow_right",
                    size : 20,
                  }),
                  on_click   : __handle_checkout,
                })}
              </div>
            </div>

            <section
              className="rounded-[1.25rem] border border-hairline bg-shell-raised p-[1.4rem] max-[820px]:rounded-[0.9rem] max-[820px]:p-4"
              aria-labelledby="product_detail_reviews_title"
            >
              <div className="flex items-baseline justify-between border-b border-hairline pb-4">
                <h2 className="m-0 text-base" id="product_detail_reviews_title">
                  Ulasan ({detail.rating_count})
                </h2>
                <span className="text-[0.7rem] text-ink-secondary">{detail.rating_average} dari 5</span>
              </div>

              <div>
                {detail.reviews.map((review) => {
                  const review_images = review.image_ids
                    .map((image_id) =>
                      detail.gallery.find((item) => item.id === image_id))
                    .filter((item): item is product_gallery_item =>
                      item !== undefined);

                  return (
                    <article className="border-b border-hairline py-[1.35rem] last:border-b-0 last:pb-0" key={review.id}>
                      <header className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-[0.7rem] max-[1180px]:grid-cols-[auto_minmax(0,1fr)]">
                        <span className="flex size-[2.6rem] items-center justify-center rounded-full bg-stage text-[0.68rem] font-extrabold">
                          {review.initials}
                        </span>
                        <div className="flex flex-col gap-[0.2rem]">
                          <strong className="text-[0.78rem]">{review.author}</strong>
                          <span className="text-[0.64rem] text-ink-secondary">{review.date}</span>
                        </div>
                        <span
                          className="flex gap-[0.12rem] text-warm-accent max-[1180px]:col-start-2"
                          aria-label={`${review.rating} dari 5 bintang`}
                        >
                          {Array.from(
                            { length: review.rating },
                            (_, index) => (
                              <span key={index}>
                                {create_element(__solar_icon, {
                                  name   : "star",
                                  size   : 14,
                                  weight : "Bold",
                                })}
                              </span>
                            ),
                          )}
                        </span>
                      </header>
                      <p className="mt-[0.85rem] mb-0 text-[0.78rem] leading-normal text-ink-secondary">{review.body}</p>
                      {review_images.length > 0 ? (
                        <div
                          className="mt-[0.85rem] flex gap-[0.45rem]"
                          aria-label={`Foto dari ${review.author}`}
                        >
                          {review_images.map((image) => (
                            <div className="size-[4.5rem] overflow-hidden rounded-[0.55rem] bg-stage" key={image.id}>
                              {create_element(next_image, {
                                alt       : image.alt,
                                className : "h-full w-full object-cover",
                                height    : image.height,
                                sizes     : "72px",
                                src       : image.image,
                                width     : image.width,
                              })}
                            </div>
                          ))}
                        </div>
                      ) : null}
                    </article>
                  );
                })}
              </div>
            </section>
          </aside>
        </div>

        <section
          className="mt-[clamp(4rem,7vw,8rem)] grid grid-cols-[minmax(14rem,0.55fr)_minmax(0,1fr)] gap-[clamp(2rem,5vw,6rem)] border-t border-hairline pt-[clamp(3rem,5vw,6rem)] max-[820px]:mt-[4.5rem] max-[820px]:block max-[820px]:pt-[3.5rem]"
          aria-labelledby="product_detail_related_title"
        >
          <div>
            <h2 className="m-0 text-[clamp(2.75rem,4.6vw,5.75rem)] leading-[0.95] font-black tracking-[-0.055em] max-[820px]:max-w-[22rem] max-[820px]:text-[clamp(2.8rem,13vw,4rem)]" id="product_detail_related_title">Pasangkan jadi satu set.</h2>
          </div>
          <div className="grid grid-cols-2 gap-4 max-[820px]:mt-8 max-[820px]:gap-[0.65rem] max-[360px]:grid-cols-1">
            {related_products.map((related_product) =>
              create_element(__product_card, {
                alt        : related_product.alt,
                class_name : "mt-0! animate-none rounded-[1.1rem]! p-[0.65rem_0.65rem_0]! [&>div:first-child]:h-[clamp(18rem,28vw,30rem)] [&>div:first-child>img]:object-contain [&>div:first-child>img]:object-center [&>div:first-child>img]:p-[5%] [&>div:last-child]:p-[1.25rem_1rem_1.4rem] max-[820px]:block! max-[820px]:p-[0.45rem_0.45rem_0]! max-[820px]:[&>div:first-child]:h-[clamp(13rem,53vw,20rem)] max-[820px]:[&>div:last-child]:p-[1rem_0.65rem_1.15rem] max-[820px]:[&>div:last-child>strong]:text-[0.92rem] max-[820px]:[&>div:last-child>span]:text-[0.76rem] max-[360px]:[&>div:first-child]:h-80",
                image      : related_product.image,
                key        : related_product.id,
                sizes      : "(max-width: 360px) calc(100vw - 2rem), (max-width: 820px) 45vw, 32vw",
                subtitle   : related_product.price,
                title      : related_product.name,
              }))}
          </div>
        </section>
      </main>
    </div>
  );

}
