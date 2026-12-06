"use client";

import next_image                         from "next/image";
import {
  createElement as create_element,
  type FormEvent as form_event,
  useState       as use_state,
} from "react";

import {
  type detailed_catalog_product,
  type product_variant,
} from "@/components/product/product_catalog";
import {
  __indonesia_provinces,
  __indonesia_regencies,
} from "@/components/product/indonesia_regions";
import { __store_header } from "@/components/store/store_header";
import { __subpage_navigation_items } from "@/components/store/store_navigation";
import { __action_button } from "@/components/ui/action_button";
import {
  __dropdown,
  type dropdown_option,
} from "@/components/ui/dropdown";
import { __solar_icon } from "@/components/ui/solar_icon";

type product_checkout_properties = {
  product          : detailed_catalog_product;
  selected_size    : string;
  selected_variant : product_variant;
};

type checkout_field = {
  autocomplete : string;
  id           : string;
  input_mode?  : "email" | "numeric" | "tel" | "text";
  label        : string;
  placeholder  : string;
  type?        : "email" | "tel" | "text";
  wide?        : boolean;
};

type payment_method_id = "dana" | "gopay" | "qris" | "shopeepay";

type payment_method = {
  icon  : string;
  id    : payment_method_id;
  label : string;
};

const __contact_fields: readonly checkout_field[] = [
  {
    autocomplete : "email",
    id           : "email",
    input_mode   : "email",
    label        : "Email",
    placeholder  : "nama@email.com",
    type         : "email",
  },
  {
    autocomplete : "tel",
    id           : "phone",
    input_mode   : "tel",
    label        : "Nomor telepon",
    placeholder  : "08xx xxxx xxxx",
    type         : "tel",
  },
] as const;

const __address_fields: readonly checkout_field[] = [
  {
    autocomplete : "name",
    id           : "full_name",
    label        : "Nama lengkap",
    placeholder  : "Nama penerima",
    wide         : true,
  },
  {
    autocomplete : "street-address",
    id           : "address",
    label        : "Alamat",
    placeholder  : "Nama jalan, nomor rumah, dan detail lainnya",
    wide         : true,
  },
] as const;

const __postal_code_field: checkout_field = {
  autocomplete : "postal-code",
  id           : "postal_code",
  input_mode   : "numeric",
  label        : "Kode pos",
  placeholder  : "00000",
};

const __province_options: readonly dropdown_option<string>[] = [
  {
    label : "Pilih provinsi",
    value : "",
  },
  ...__indonesia_provinces.map((province) => ({
    label : province.name,
    value : province.code,
  })),
];

const __payment_methods: readonly payment_method[] = [
  {
    icon  : "/assets/payments/qris.svg",
    id    : "qris",
    label : "QRIS",
  },
  {
    icon  : "/assets/payments/shopeepay.svg",
    id    : "shopeepay",
    label : "ShopeePay",
  },
  {
    icon  : "/assets/payments/gopay.svg",
    id    : "gopay",
    label : "GoPay",
  },
  {
    icon  : "/assets/payments/dana.svg",
    id    : "dana",
    label : "DANA",
  },
] as const;

/**
 * @description Renders a labeled checkout input from a compact field contract.
 * @param field The input identity, copy, and browser completion hints.
 * @returns One accessible checkout field.
 */
function __checkout_field(field: checkout_field) {

  return (
    <label
      className={[
        "flex min-w-0 flex-col gap-2 [&>span]:text-[0.76rem] [&>span]:font-bold [&>input]:min-h-[3.25rem] [&>input]:w-full [&>input]:min-w-0 [&>input]:appearance-none [&>input]:rounded-xl [&>input]:border [&>input]:border-hairline [&>input]:bg-shell-raised [&>input]:p-[0.75rem_0.9rem] [&>input]:text-ink [&>input]:placeholder:text-[rgba(98,91,93,0.62)] [&>input]:focus:border-transparent [&>input]:focus:shadow-[inset_0_0_0_2px_var(--color-focus)] [&>input]:focus:outline-0",
        field.wide ? "col-span-full max-[820px]:col-auto" : "",
      ].filter(Boolean).join(" ")}
      htmlFor={`checkout_${field.id}`}
      key={field.id}
    >
      <span>{field.label}</span>
      <input
        autoComplete={field.autocomplete}
        id={`checkout_${field.id}`}
        inputMode={field.input_mode}
        name={field.id}
        placeholder={field.placeholder}
        type={field.type ?? "text"}
      />
    </label>
  );

}

/**
 * @description Renders the UI-only product checkout experience.
 * @param properties The resolved product and validated variant selections.
 * @returns The checkout form and sticky order summary.
 */
export function __product_checkout({
  product,
  selected_size,
  selected_variant,
}: product_checkout_properties) {

  const [selected_payment_method, set_selected_payment_method] =
    use_state<payment_method_id>("qris");
  const [selected_province_code, set_selected_province_code] =
    use_state("");
  const [selected_regency_code, set_selected_regency_code] =
    use_state("");
  const visible_regencies = selected_province_code
    ? __indonesia_regencies.filter(
        (regency) => regency.province_code === selected_province_code,
      )
    : __indonesia_regencies;
  const regency_options: readonly dropdown_option<string>[] = [
    {
      label : "Pilih kota atau kabupaten",
      value : "",
    },
    ...visible_regencies.map((regency) => ({
      label : regency.name,
      value : regency.code,
    })),
  ];

  function __prevent_checkout(event: form_event<HTMLFormElement>) {

    event.preventDefault();

  }

  function __select_province(province_code: string) {

    set_selected_province_code(province_code);

    const selected_regency = __indonesia_regencies.find(
      (regency) => regency.code === selected_regency_code,
    );

    if (selected_regency?.province_code !== province_code) {
      set_selected_regency_code("");
    }

  }

  function __select_regency(regency_code: string) {

    set_selected_regency_code(regency_code);

    const selected_regency = __indonesia_regencies.find(
      (regency) => regency.code === regency_code,
    );

    if (selected_regency) {
      set_selected_province_code(selected_regency.province_code);
    }

  }

  return (
    <div
      className="min-h-dvh overflow-x-clip bg-shell [&>header:first-child]:sticky [&>header:first-child]:top-0 [&>header:first-child]:h-[4.25rem] [&>header:first-child]:bg-navigation-surface [&>header:first-child]:opacity-100 [&>header:first-child]:filter-none [&>header:first-child]:transform-none"
      lang="id"
    >
      {create_element(__store_header, {
        navigation_items        : __subpage_navigation_items,
        show_product_navigation : false,
      })}

      <main className="mx-auto max-w-[112rem] px-[clamp(1.5rem,3.5vw,4.5rem)] pt-[clamp(1.5rem,2.7vw,3.5rem)] pb-[clamp(5rem,7vw,9rem)] max-[1180px]:px-6 max-[820px]:p-[1rem_1rem_4.5rem]">
        <nav className="mb-[clamp(2rem,4vw,4.5rem)] flex min-h-11 items-center gap-[0.55rem] text-[0.8rem] text-ink-secondary max-[820px]:mb-8" aria-label="Jejak halaman">
          <a className="inline-flex min-h-11 items-center text-ink transition-colors duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:text-oxblood" href={`/products/${product.uuid}`}>Kembali ke produk</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Checkout</span>
        </nav>

        <header className="mb-[clamp(2.5rem,5vw,5.5rem)] grid grid-cols-[minmax(0,1fr)_minmax(18rem,0.35fr)] gap-[0.85rem] max-[820px]:mb-10 max-[820px]:block">
          <h1 className="m-0 max-w-[60rem] text-[clamp(3.4rem,6.5vw,7.6rem)] leading-[0.88] font-black tracking-[-0.065em] max-[820px]:text-[clamp(3.25rem,16vw,5rem)]">Selesaikan pesananmu.</h1>
          <p className="m-0 max-w-[27rem] self-end text-[clamp(0.9rem,1.15vw,1.08rem)] leading-normal text-ink-secondary max-[820px]:mt-5">
            Isi alamat pengirimanmu. Pembayaran belum tersedia, jadi kamu belum
            akan dikenai biaya.
          </p>
        </header>

        <div className="grid grid-cols-[minmax(0,1.45fr)_minmax(24rem,0.7fr)] items-start gap-[clamp(1rem,2vw,2rem)] max-[1180px]:grid-cols-[minmax(0,1.3fr)_minmax(20rem,0.7fr)] max-[820px]:grid-cols-1">
          <form
            className="grid min-w-0 gap-4"
            onSubmit={__prevent_checkout}
          >
            <section
              className="rounded-[1.25rem] border border-hairline bg-stage p-[clamp(1.4rem,2.7vw,3rem)] max-[1180px]:p-7 max-[820px]:rounded-[0.9rem] max-[820px]:p-5"
              aria-labelledby="checkout_contact_title"
            >
              <div className="mb-[clamp(1.5rem,2.4vw,2.5rem)] block items-start">
                <div>
                  <h2 className="m-0 text-[clamp(1.65rem,2.4vw,2.4rem)] leading-none tracking-[-0.045em]" id="checkout_contact_title">Kontak</h2>
                  <p className="mt-[0.55rem] mb-0 max-w-[38rem] text-[0.83rem] leading-[1.45] text-ink-secondary">Untuk pembaruan status pesanan dan pengiriman.</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-[0.9rem] max-[820px]:grid-cols-1">
                {__contact_fields.map(__checkout_field)}
              </div>
            </section>

            <section
              className="rounded-[1.25rem] border border-hairline bg-stage p-[clamp(1.4rem,2.7vw,3rem)] max-[1180px]:p-7 max-[820px]:rounded-[0.9rem] max-[820px]:p-5"
              aria-labelledby="checkout_address_title"
            >
              <div className="mb-[clamp(1.5rem,2.4vw,2.5rem)] block items-start">
                <div>
                  <h2 className="m-0 text-[clamp(1.65rem,2.4vw,2.4rem)] leading-none tracking-[-0.045em]" id="checkout_address_title">Alamat pengiriman</h2>
                  <p className="mt-[0.55rem] mb-0 max-w-[38rem] text-[0.83rem] leading-[1.45] text-ink-secondary">Pastikan alamat dapat dijangkau oleh kurir.</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-[0.9rem] max-[820px]:grid-cols-1">
                {__address_fields.map(__checkout_field)}
                <div className="flex min-w-0 flex-col gap-2 [&>span]:text-[0.76rem] [&>span]:font-bold">
                  <span>Kota atau kabupaten</span>
                  {create_element(__dropdown<string>, {
                    aria_label          : "Pilih kota atau kabupaten",
                    class_name          : "[&>button]:min-h-[3.25rem] [&>button]:rounded-xl [&>button]:border [&>button]:border-hairline [&>button]:bg-shell-raised [&>button]:pl-[0.9rem] [&>button]:focus-visible:border-transparent [&>button]:focus-visible:shadow-[inset_0_0_0_2px_var(--color-focus)] [&>button]:focus-visible:outline-0 [&>div]:z-50 [&>div]:w-full [&>div]:min-w-full [&>div]:max-w-full [&>div>div[role=listbox]>button]:min-h-[2.9rem] [&>div>div[role=listbox]>button]:gap-4 [&>div>div[role=listbox]>button]:whitespace-normal [&>div>div[role=listbox]>button>span:last-child]:ml-auto [&>div>div[role=listbox]>button>span:last-child]:shrink-0",
                    empty_label         : "Kota atau kabupaten tidak ditemukan",
                    on_change           : __select_regency,
                    options             : regency_options,
                    searchable          : true,
                    search_placeholder  : "Cari kota atau kabupaten",
                    value               : selected_regency_code,
                  })}
                </div>
                <div className="flex min-w-0 flex-col gap-2 [&>span]:text-[0.76rem] [&>span]:font-bold">
                  <span>Provinsi</span>
                  {create_element(__dropdown<string>, {
                    aria_label          : "Pilih provinsi",
                    class_name          : "[&>button]:min-h-[3.25rem] [&>button]:rounded-xl [&>button]:border [&>button]:border-hairline [&>button]:bg-shell-raised [&>button]:pl-[0.9rem] [&>button]:focus-visible:border-transparent [&>button]:focus-visible:shadow-[inset_0_0_0_2px_var(--color-focus)] [&>button]:focus-visible:outline-0 [&>div]:z-50 [&>div]:w-full [&>div]:min-w-full [&>div]:max-w-full [&>div>div[role=listbox]>button]:min-h-[2.9rem] [&>div>div[role=listbox]>button]:gap-4 [&>div>div[role=listbox]>button]:whitespace-normal [&>div>div[role=listbox]>button>span:last-child]:ml-auto [&>div>div[role=listbox]>button>span:last-child]:shrink-0",
                    empty_label         : "Provinsi tidak ditemukan",
                    on_change           : __select_province,
                    options             : __province_options,
                    searchable          : true,
                    search_placeholder  : "Cari provinsi",
                    value               : selected_province_code,
                  })}
                </div>
                {__checkout_field(__postal_code_field)}
              </div>
            </section>

            <section
              className="rounded-[1.25rem] border border-hairline bg-stage p-[clamp(1.4rem,2.7vw,3rem)] max-[1180px]:p-7 max-[820px]:rounded-[0.9rem] max-[820px]:p-5"
              aria-labelledby="checkout_shipping_title"
            >
              <div className="mb-[clamp(1.5rem,2.4vw,2.5rem)] block items-start">
                <div>
                  <h2 className="m-0 text-[clamp(1.65rem,2.4vw,2.4rem)] leading-none tracking-[-0.045em]" id="checkout_shipping_title">Metode pengiriman</h2>
                  <p className="mt-[0.55rem] mb-0 max-w-[38rem] text-[0.83rem] leading-[1.45] text-ink-secondary">Satu pilihan pengiriman tersedia untuk pesanan ini.</p>
                </div>
              </div>
              <label className="grid min-h-[5.25rem] cursor-pointer grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-[0.8rem] rounded-2xl border border-ink bg-shell-raised p-4 max-[360px]:grid-cols-[auto_minmax(0,1fr)] max-[360px]:items-start">
                <input className="peer absolute size-px opacity-0" defaultChecked name="shipping_method" type="radio" />
                <span className="relative size-[1.2rem] rounded-full border border-ink after:absolute after:inset-[0.2rem] after:rounded-full after:bg-oxblood after:content-[''] peer-focus-visible:outline-3 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-focus" />
                <span className="flex flex-col gap-1">
                  <strong>Pengiriman reguler</strong>
                  <small className="text-[0.76rem] text-ink-secondary">Perkiraan tiba dalam 3–6 hari kerja</small>
                </span>
                <strong className="ml-auto text-right text-[0.84rem] max-[360px]:col-start-2">Gratis</strong>
              </label>
            </section>

            <section
              className="rounded-[1.25rem] border border-hairline bg-stage p-[clamp(1.4rem,2.7vw,3rem)] max-[1180px]:p-7 max-[820px]:rounded-[0.9rem] max-[820px]:p-5"
              aria-labelledby="checkout_payment_title"
            >
              <div className="mb-[clamp(1.5rem,2.4vw,2.5rem)] block items-start">
                <div>
                  <h2 className="m-0 text-[clamp(1.65rem,2.4vw,2.4rem)] leading-none tracking-[-0.045em]" id="checkout_payment_title">Pembayaran</h2>
                  <p className="mt-[0.55rem] mb-0 max-w-[38rem] text-[0.83rem] leading-[1.45] text-ink-secondary">
                    Pilih metode pembayaran. Transaksi akan diproses melalui
                    Xendit setelah integrasi diaktifkan.
                  </p>
                </div>
              </div>

              <div
                className="grid grid-cols-4 gap-[0.65rem] max-[820px]:grid-cols-2"
                aria-label="Pilih metode pembayaran"
                role="group"
              >
                {__payment_methods.map((method) => (
                  <button
                    aria-label={method.label}
                    aria-pressed={selected_payment_method === method.id}
                    className="flex min-h-[6.25rem] flex-col items-center justify-center gap-[0.45rem] rounded-[0.9rem] border border-hairline bg-shell-raised p-[0.65rem] text-ink transition-[border-color,box-shadow,transform] duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[0.1rem] aria-pressed:border-ink aria-pressed:shadow-[inset_0_0_0_1px_var(--color-ink)]"
                    key={method.id}
                    onClick={() => set_selected_payment_method(method.id)}
                    type="button"
                  >
                    {create_element(next_image, {
                      alt       : "",
                      className : "h-[2.15rem] w-auto max-w-24 object-contain",
                      height    : 34,
                      src       : method.icon,
                      width     : 88,
                    })}
                  </button>
                ))}
              </div>

              <div className="mt-4 grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-x-[0.55rem] gap-y-[0.2rem] rounded-[0.9rem] border border-hairline bg-[rgba(255,253,248,0.55)] p-[0.9rem_1rem]">
                <span className="text-[0.72rem] text-ink-secondary">Diproses oleh</span>
                <strong className="text-[0.98rem] text-[#5b36f2]">Xendit</strong>
                <small className="col-span-full text-[0.72rem] text-ink-secondary">
                  Metode yang dipilih:{" "}
                  {__payment_methods.find(
                    (method) => method.id === selected_payment_method,
                  )?.label}
                </small>
              </div>

              {create_element(__action_button, {
                aria_label : "Pembayaran segera tersedia",
                children   : "Pembayaran segera tersedia",
                class_name : "mt-6 flex min-h-14 w-full cursor-not-allowed items-center justify-between gap-4 rounded-full border-0 bg-ink p-[0.45rem_0.5rem_0.45rem_1.25rem] text-shell-raised opacity-50 [&>span:last-child]:flex [&>span:last-child]:size-[2.55rem] [&>span:last-child]:items-center [&>span:last-child]:justify-center [&>span:last-child]:rounded-full [&>span:last-child]:bg-shell-raised [&>span:last-child]:text-ink",
                disabled   : true,
                icon       : create_element(__solar_icon, {
                  name : "arrow_right",
                  size : 20,
                }),
                on_click   : () => undefined,
              })}
            </section>
          </form>

          <aside
            className="sticky top-[5.75rem] min-w-0 rounded-[1.25rem] bg-ink p-[1.15rem] text-shell-raised max-[820px]:static"
            aria-labelledby="checkout_summary_title"
          >
            <div className="flex items-center justify-between p-[0.25rem_0.25rem_1rem] text-[0.78rem] text-[rgba(255,253,248,0.64)]">
              <span id="checkout_summary_title">Pesananmu</span>
              <span>1 item</span>
            </div>

            <div className="grid grid-cols-[minmax(7.5rem,0.7fr)_minmax(0,1fr)] gap-4 rounded-2xl bg-shell-raised p-3 text-ink max-[1180px]:grid-cols-[7.5rem_minmax(0,1fr)] max-[820px]:grid-cols-[minmax(7.5rem,0.65fr)_minmax(0,1fr)] max-[360px]:grid-cols-1">
              <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-stage max-[360px]:aspect-[5/4]">
                {create_element(next_image, {
                  alt       : selected_variant.alt,
                  className : "object-contain",
                  fill      : true,
                  priority  : true,
                  sizes     : "(max-width: 820px) 8rem, 10rem",
                  src       : selected_variant.image,
                })}
              </div>
              <div className="[&_dl]:m-0 [&_dl]:grid [&_dl]:gap-[0.35rem] [&_dl>div]:flex [&_dl>div]:justify-between [&_dl>div]:gap-4 [&_dl>div]:text-[0.76rem] [&_dt]:text-ink-secondary [&_dd]:m-0 [&_dd]:text-right [&_dd]:font-bold">
                <h2 className="mt-[0.35rem] mb-5 text-[clamp(1.4rem,2.1vw,2rem)] leading-none tracking-[-0.04em]" id="checkout_summary_title">{product.name}</h2>
                <dl>
                  <div>
                    <dt>Warna</dt>
                    <dd>{selected_variant.label}</dd>
                  </div>
                  <div>
                    <dt>Ukuran</dt>
                    <dd>{selected_size}</dd>
                  </div>
                  <div>
                    <dt>Jumlah</dt>
                    <dd>1</dd>
                  </div>
                </dl>
              </div>
            </div>

            <dl className="mt-5 mb-0 grid gap-[0.85rem] [&>div]:flex [&>div]:justify-between [&>div]:text-[0.84rem] [&_dd]:m-0 [&_dd]:tabular-nums">
              <div>
                <dt>Subtotal</dt>
                <dd>{product.price}</dd>
              </div>
              <div>
                <dt>Pengiriman</dt>
                <dd>Gratis</dd>
              </div>
              <div className="mt-[0.35rem] items-baseline border-t border-[rgba(255,253,248,0.16)] pt-[1.15rem] text-[1.15rem]! font-extrabold [&>dd]:text-[clamp(1.45rem,2.2vw,2rem)] [&>dd]:tracking-[-0.04em]">
                <dt>Total</dt>
                <dd>{product.price}</dd>
              </div>
            </dl>

            <p className="mt-5 mb-0 text-[0.7rem] leading-[1.45] text-[rgba(255,253,248,0.58)]">
              Pembayaran belum tersedia, jadi kamu belum akan dikenai biaya.
            </p>
          </aside>
        </div>
      </main>
    </div>
  );

}
