"use client";

import next_image                         from "next/image";
import next_link                          from "next/link";
import { usePathname as use_pathname }     from "next/navigation";
import {
  createElement as create_element,
  type ReactNode,
  useEffect as use_effect,
  useId as use_id,
  useRef as use_ref,
  useState as use_state,
} from "react";

import { __use_profile }               from "@/components/page/profile_page/profile_state";
import { __brand_lockup }              from "@/components/store/brand_lockup";
import { __avatar }                    from "@/components/ui/avatar";
import {
  __solar_icon,
  type solar_icon_name,
} from "@/components/ui/solar_icon";

type profile_shell_properties = {
  children : ReactNode;
};

type profile_navigation_item = {
  href  : string;
  icon  : solar_icon_name;
  label : string;
};

const __profile_navigation_items: readonly profile_navigation_item[] = [
  {
    href  : "/profile/settings",
    icon  : "settings",
    label : "Pengaturan profil",
  },
  {
    href  : "/profile/orders",
    icon  : "bag",
    label : "Pesanan",
  },
  {
    href  : "/profile/saved",
    icon  : "heart",
    label : "Produk tersimpan",
  },
  {
    href  : "/profile/addresses",
    icon  : "map_point",
    label : "Alamat",
  },
] as const;

const __profile_navigation_link_class = "relative flex min-h-12 items-center gap-3 rounded-xl border-0 px-3 text-[0.86rem] text-ink-secondary transition-[color,transform] duration-[180ms] ease-[cubic-bezier(0.16,1,0.3,1)] after:ml-auto after:size-[0.3rem] after:scale-[0.4] after:rounded-full after:bg-current after:opacity-0 after:transition-[opacity,transform] after:duration-[180ms] after:ease-[cubic-bezier(0.16,1,0.3,1)] hover:translate-x-[0.2rem] hover:text-ink focus-visible:translate-x-[0.2rem] focus-visible:text-ink active:translate-x-[0.2rem] active:scale-[0.985] max-[1180px]:px-[0.9rem] max-[1180px]:text-[0.88rem] max-[820px]:gap-3 max-[820px]:px-3 max-[820px]:text-[0.88rem] max-[820px]:hover:translate-x-0 max-[820px]:focus-visible:translate-x-0 max-[820px]:active:translate-x-0 max-[820px]:active:scale-100 max-[820px]:[&>svg]:size-[1.15rem]";

const __profile_navigation_active_class = "font-[650] text-oxblood after:scale-100 after:opacity-100";

/**
 * @description Renders the shared profile header, account hero, and responsive navigation.
 * @param properties The active nested profile route content.
 * @returns The common profile route shell.
 */
export function __profile_shell({
  children,
}: profile_shell_properties) {

  const pathname                         = use_pathname();
  const is_profile_overview              = pathname === "/profile";
  const [sidebar_open, set_sidebar_open] = use_state(false);
  const sidebar_panel_id                 = use_id();
  const sidebar_trigger_ref              = use_ref<HTMLButtonElement>(null);
  const sidebar_close_ref                = use_ref<HTMLButtonElement>(null);
  const {
    addresses,
    orders,
    profile,
    saved_product_ids,
  } = __use_profile();
  const statistics = [
    {
      label : "Pesanan",
      value : orders.length,
    },
    {
      label : "Tersimpan",
      value : saved_product_ids.length,
    },
    {
      label : "Alamat",
      value : addresses.length,
    },
  ] as const;

  function __close_sidebar(restore_focus = false) {

    set_sidebar_open(false);

    if (restore_focus) {
      requestAnimationFrame(() => sidebar_trigger_ref.current?.focus());
    }

  }

  use_effect(() => {

    set_sidebar_open(false);

  }, [pathname]);

  use_effect(() => {

    if (!sidebar_open) {
      return;
    }

    const previous_overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    sidebar_close_ref.current?.focus();

    function __handle_key_down(event: KeyboardEvent) {

      if (event.key === "Escape") {
        __close_sidebar(true);
      }

    }

    document.addEventListener("keydown", __handle_key_down);

    return () => {
      document.body.style.overflow = previous_overflow;
      document.removeEventListener("keydown", __handle_key_down);
    };

  }, [sidebar_open]);

  return (
    <div className="grid min-h-dvh grid-cols-[clamp(14.5rem,17vw,16.5rem)_minmax(0,1fr)] overflow-x-clip bg-shell-raised max-[1180px]:grid-cols-[13.5rem_minmax(0,1fr)] max-[820px]:block" lang="id">
      <aside
        className="sticky top-0 flex h-dvh flex-col bg-shell-raised p-[clamp(1.75rem,3vw,2.75rem)_clamp(1.15rem,1.75vw,1.5rem)_1.5rem] max-[1180px]:px-5 max-[820px]:z-40 max-[820px]:m-0 max-[820px]:flex max-[820px]:h-[4.75rem] max-[820px]:items-center max-[820px]:justify-center max-[820px]:overflow-visible max-[820px]:border-b max-[820px]:border-hairline max-[820px]:px-4 max-[820px]:py-0"
      >
        <div className="block max-[820px]:grid max-[820px]:w-full max-[820px]:grid-cols-[2.75rem_minmax(0,1fr)_2.75rem] max-[820px]:items-center">
          <button
            aria-controls={sidebar_panel_id}
            aria-expanded={sidebar_open}
            aria-label={sidebar_open ? "Tutup navigasi profil" : "Buka navigasi profil"}
            className="hidden max-[820px]:col-start-1 max-[820px]:row-start-1 max-[820px]:flex max-[820px]:size-11 max-[820px]:items-center max-[820px]:justify-center max-[820px]:rounded-full max-[820px]:border max-[820px]:border-hairline max-[820px]:bg-transparent"
            onClick={() => set_sidebar_open((is_open) => !is_open)}
            ref={sidebar_trigger_ref}
            type="button"
          >
            {create_element(__solar_icon, {
              name : "hamburger_menu",
              size : 20,
            })}
          </button>

          {create_element(__brand_lockup, {
            class_name : "static mb-[clamp(2rem,4vh,3rem)] ml-3 flex translate-none flex-row items-center gap-[0.65rem] self-start [&>img]:h-[1.9rem] [&>span:nth-of-type(1)]:ml-0 [&>span:nth-of-type(1)]:text-[0.66rem] [&>span:nth-of-type(1)]:tracking-[0.3em] max-[820px]:col-start-2 max-[820px]:m-auto max-[820px]:w-fit max-[820px]:self-auto max-[820px]:[&>img]:block max-[820px]:[&>img]:h-[1.85rem] max-[820px]:[&>span:nth-of-type(1)]:block max-[820px]:[&>span:nth-of-type(2)]:hidden",
          })}
        </div>

        <button
          aria-label="Tutup navigasi profil"
          className={[
            "hidden max-[820px]:fixed max-[820px]:inset-0 max-[820px]:z-[41] max-[820px]:block max-[820px]:border-0 max-[820px]:bg-[rgba(23,18,22,0.3)] max-[820px]:transition-opacity max-[820px]:duration-[220ms] max-[820px]:ease-[cubic-bezier(0.16,1,0.3,1)]",
            sidebar_open
              ? "max-[820px]:visible max-[820px]:pointer-events-auto max-[820px]:opacity-100"
              : "max-[820px]:invisible max-[820px]:pointer-events-none max-[820px]:opacity-0",
          ].join(" ")}
          onClick={() => __close_sidebar(true)}
          tabIndex={sidebar_open ? 0 : -1}
          type="button"
        />

        <div
          className={[
            "flex min-h-0 flex-1 flex-col max-[820px]:fixed max-[820px]:inset-y-0 max-[820px]:left-0 max-[820px]:z-[42] max-[820px]:w-[min(19rem,calc(100vw_-_3.5rem))] max-[820px]:bg-shell-raised max-[820px]:p-[5.5rem_1rem_1.25rem] max-[820px]:shadow-[1.5rem_0_4rem_rgba(23,18,22,0.14)]",
            sidebar_open
              ? "max-[820px]:visible max-[820px]:translate-x-0 max-[820px]:[transition:transform_280ms_cubic-bezier(0.16,1,0.3,1),visibility_0s]"
              : "max-[820px]:invisible max-[820px]:-translate-x-[102%] max-[820px]:[transition:transform_280ms_cubic-bezier(0.16,1,0.3,1),visibility_0s_linear_280ms]",
          ].join(" ")}
          id={sidebar_panel_id}
        >
          <button
            aria-label="Tutup navigasi profil"
            className="hidden max-[820px]:absolute max-[820px]:top-4 max-[820px]:right-4 max-[820px]:flex max-[820px]:size-11 max-[820px]:items-center max-[820px]:justify-center max-[820px]:rounded-full max-[820px]:border max-[820px]:border-hairline max-[820px]:bg-transparent max-[820px]:[&>span]:absolute max-[820px]:[&>span]:h-px max-[820px]:[&>span]:w-4 max-[820px]:[&>span]:rotate-45 max-[820px]:[&>span]:bg-current max-[820px]:[&>span+span]:-rotate-45"
            onClick={() => __close_sidebar(true)}
            ref={sidebar_close_ref}
            type="button"
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>

          <nav className="grid gap-[0.2rem] max-[820px]:gap-1" aria-label="Navigasi profil">
            {create_element(next_link, {
              "aria-current" : is_profile_overview ? "page" : undefined,
              children       : (
                <>
                  {create_element(__solar_icon, {
                    name   : "user_circle",
                    size   : 24,
                    weight : is_profile_overview ? "Bold" : "Linear",
                  })}
                  <span>Profil</span>
                </>
              ),
              className      : [
                __profile_navigation_link_class,
                "mb-[0.8rem] font-[650] max-[820px]:shadow-none",
                is_profile_overview ? __profile_navigation_active_class : "",
              ].filter(Boolean).join(" "),
              href           : "/profile",
              onClick        : () => __close_sidebar(),
            })}

            <div className="grid gap-[0.2rem] border-t border-hairline pt-[0.8rem] max-[820px]:gap-1">
              {__profile_navigation_items.map((item) => {
                const is_active = pathname === item.href;

                return create_element(next_link, {
                  "aria-current" : is_active ? "page" : undefined,
                  children       : (
                    <>
                      {create_element(__solar_icon, {
                        name   : item.icon,
                        size   : 22,
                        weight : is_active ? "Bold" : "Linear",
                      })}
                      <span>{item.label}</span>
                    </>
                  ),
                  className      : [
                    __profile_navigation_link_class,
                    is_active ? __profile_navigation_active_class : "",
                  ].filter(Boolean).join(" "),
                  href           : item.href,
                  key            : item.href,
                  onClick        : () => __close_sidebar(),
                });
              })}
            </div>
          </nav>

          <button
            className="mt-auto flex min-h-16 w-full cursor-not-allowed flex-col items-start border-0 border-t border-hairline bg-transparent p-[0.9rem_0.75rem_0] text-left text-ink-secondary opacity-[0.55] [&>span]:text-[0.82rem] [&>span]:text-oxblood [&>small]:mt-[0.2rem] [&>small]:text-[0.64rem]"
            disabled
            title="Keluar tersedia setelah akun diaktifkan"
            type="button"
          >
            <span>Keluar</span>
            <small>Tersedia setelah akun diaktifkan</small>
          </button>
        </div>
      </aside>

      <div className="min-w-0 border-l border-hairline max-[820px]:border-l-0">
        <header className="flex min-h-[6.5rem] w-full items-center justify-between gap-4 px-[clamp(1.5rem,3.25vw,3.5rem)] py-5 max-[820px]:min-h-20 max-[820px]:p-3 max-[820px]:px-4">
          {create_element(next_link, {
            children : (
              <>
                {create_element(__solar_icon, {
                  name : "search",
                  size : 26,
                })}
                <span>Cari produk, kategori, atau koleksi</span>
              </>
            ),
            className : "flex min-h-[3.25rem] w-[min(48rem,calc(100%_-_4.75rem))] items-center gap-3 rounded-[0.95rem] border border-hairline px-4 text-[0.86rem] text-ink-secondary transition-[border-color,box-shadow,color] duration-[180ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[rgba(23,18,22,0.26)] hover:text-ink hover:shadow-[0_0.75rem_2rem_rgba(23,18,22,0.06)] focus-visible:border-[rgba(23,18,22,0.26)] focus-visible:text-ink focus-visible:shadow-[0_0.75rem_2rem_rgba(23,18,22,0.06)] max-[820px]:min-h-12 max-[820px]:w-[calc(100%_-_3.75rem)] max-[820px]:rounded-[0.85rem] max-[820px]:text-[0.78rem]",
            href      : "/#produk",
          })}
          {create_element(next_link, {
            "aria-label" : "Buka pengaturan profil",
            children     : create_element(__avatar, {
              alt        : `Foto profil ${profile.name}`,
              class_name : "border border-hairline",
              size       : 44,
              src        : profile.avatar_src,
            }),
            className    : "shrink-0 rounded-full",
            href         : "/profile/settings",
          })}
        </header>

        <main className={[
          "m-0 w-full px-[clamp(1.5rem,3.25vw,3.5rem)] pb-[clamp(3rem,5vw,5rem)] max-[820px]:p-4",
          is_profile_overview
            ? ""
            : "pt-[clamp(1.25rem,2.25vw,2.25rem)] max-[820px]:pt-4",
        ].join(" ")}>
          {is_profile_overview ? (
            <section className="relative mb-[clamp(2.75rem,4vw,4rem)]" aria-labelledby="profile_name">
            <div className="relative h-[clamp(13.5rem,18vw,18rem)] overflow-hidden rounded-[1.25rem] after:absolute after:inset-0 after:bg-[rgba(25,9,16,0.12)] max-[820px]:h-48" aria-hidden="true">
              {create_element(next_image, {
                alt       : "",
                className : "object-cover",
                fill      : true,
                priority  : true,
                sizes     : "(max-width: 820px) calc(100vw - 2rem), 1200px",
                src       : "/assets/backgrounds/footer_clouds.webp",
              })}
            </div>

            <div className="relative z-[1] mx-[clamp(1rem,2.25vw,2.25rem)] -mt-[3.9rem] grid min-h-[10.75rem] grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-[clamp(1.25rem,2.5vw,2.25rem)] gap-y-[0.85rem] max-[1180px]:gap-x-6 max-[820px]:mx-3 max-[820px]:-mt-10 max-[820px]:flex max-[820px]:flex-wrap max-[820px]:items-start max-[820px]:gap-4 max-[820px]:p-4 max-[360px]:mx-[0.35rem]">
              {create_element(__avatar, {
                alt        : `Foto profil ${profile.name}`,
                class_name : "col-start-1 row-start-1 shrink-0 border-[0.2rem] border-shell-raised bg-stage shadow-none [height:6rem]! [width:6rem]! max-[820px]:-mt-10 max-[820px]:[height:5.5rem]! max-[820px]:[width:5.5rem]!",
                size       : 112,
                src        : profile.avatar_src,
              })}

              <div className="col-[1/3] row-start-2 min-w-0 max-[820px]:flex-[1_1_calc(100%_-_7rem)] max-[360px]:basis-full">
                <h1 className="m-0 text-[clamp(2.1rem,3vw,3.5rem)] leading-none font-[650] tracking-[-0.055em] max-[820px]:text-[2rem]" id="profile_name">{profile.name}</h1>
                <p className="mt-2 mb-0 max-w-[34rem] leading-[1.45] text-ink-secondary max-[820px]:text-[0.82rem]">{profile.bio}</p>
              </div>

              <div className="col-start-2 row-start-1 flex -translate-y-2 items-center max-[820px]:order-4 max-[820px]:w-full max-[820px]:translate-y-0 max-[820px]:border-t max-[820px]:border-hairline max-[820px]:pt-4" aria-label="Ringkasan akun">
                {statistics.map((statistic) => (
                  <div className="inline-flex min-w-[7.25rem] items-baseline gap-[0.4rem] border-l border-hairline px-[1.1rem] first:border-l-0 first:pl-0 max-[1180px]:min-w-[6.25rem] max-[1180px]:px-[0.85rem] max-[820px]:min-w-0 max-[820px]:flex-1 max-[820px]:px-3 max-[360px]:px-3" key={statistic.label}>
                    <strong className="text-[1.2rem] tracking-[-0.05em] tabular-nums max-[360px]:text-[1.35rem]">{statistic.value}</strong>
                    <span className="text-[0.78rem] text-ink-secondary max-[1180px]:text-[0.76rem] max-[360px]:text-[0.64rem]">{statistic.label}</span>
                  </div>
                ))}
              </div>

              {create_element(next_link, {
                children  : "Edit profil",
                className : "col-start-3 row-start-1 inline-flex min-h-11 -translate-y-5 items-center justify-center whitespace-nowrap rounded-full border border-ink bg-ink px-[1.15rem] text-shell-raised transition-[background-color,border-color,color,opacity,transform] duration-[180ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-oxblood hover:bg-oxblood max-[820px]:order-3 max-[820px]:ml-auto max-[820px]:min-h-11 max-[820px]:translate-y-0 max-[820px]:text-[0.75rem] max-[360px]:ml-0!",
                href      : "/profile/settings",
              })}
            </div>
            </section>
          ) : null}

          <div className="block">
            <div className="min-w-0">{children}</div>
          </div>
        </main>
      </div>
    </div>
  );

}
