"use client";

import {
  createElement as create_element,
  type FormEvent as form_event,
  useState     as use_state,
} from "react";

import {
  __indonesia_provinces,
  __indonesia_regencies,
} from "@/components/product/indonesia_regions";
import {
  type profile_address_input,
  __use_profile,
} from "@/components/page/profile_page/profile_state";
import {
  __dropdown,
  type dropdown_option,
} from "@/components/ui/dropdown";

type address_field_id =
  | "label"
  | "phone"
  | "postal_code"
  | "recipient"
  | "street";

type address_validation_errors = Partial<Record<keyof profile_address_input, string>>;

const __empty_address: profile_address_input = {
  label         : "",
  phone         : "",
  postal_code   : "",
  province_code : "",
  recipient     : "",
  regency_code  : "",
  street        : "",
};

const __address_fields: readonly {
  autocomplete : string;
  id           : address_field_id;
  label        : string;
  placeholder  : string;
  wide?        : boolean;
}[] = [
  {
    autocomplete : "off",
    id           : "label",
    label        : "Label alamat",
    placeholder  : "Contoh: Rumah atau Kantor",
  },
  {
    autocomplete : "name",
    id           : "recipient",
    label        : "Nama penerima",
    placeholder  : "Nama lengkap penerima",
  },
  {
    autocomplete : "tel",
    id           : "phone",
    label        : "Nomor telepon",
    placeholder  : "08xx xxxx xxxx",
  },
  {
    autocomplete : "street-address",
    id           : "street",
    label        : "Alamat lengkap",
    placeholder  : "Nama jalan, nomor rumah, dan detail lainnya",
    wide         : true,
  },
  {
    autocomplete : "postal-code",
    id           : "postal_code",
    label        : "Kode pos",
    placeholder  : "00000",
  },
] as const;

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

function __validate_address(address: profile_address_input) {

  const errors: address_validation_errors = {};
  const phone_digits = address.phone.replace(/\D/g, "");

  if (address.label.trim().length < 2) {
    errors.label = "Masukkan label alamat.";
  }

  if (address.recipient.trim().length < 2) {
    errors.recipient = "Masukkan nama penerima.";
  }

  if (phone_digits.length < 10 || phone_digits.length > 15) {
    errors.phone = "Nomor telepon harus berisi 10–15 angka.";
  }

  if (address.street.trim().length < 8) {
    errors.street = "Masukkan alamat yang lebih lengkap.";
  }

  if (!address.province_code) {
    errors.province_code = "Pilih provinsi.";
  }

  if (!address.regency_code) {
    errors.regency_code = "Pilih kota atau kabupaten.";
  }

  if (!/^\d{5}$/.test(address.postal_code.trim())) {
    errors.postal_code = "Kode pos harus terdiri dari 5 angka.";
  }

  return errors;

}

/**
 * @description Renders session-only customer address management.
 * @returns Address cards and a reusable add-or-edit form.
 */
export function __profile_addresses() {

  const {
    add_address,
    addresses,
    remove_address,
    set_primary_address,
    update_address,
  } = __use_profile();
  const [form_values, set_form_values]           = use_state<profile_address_input>(__empty_address);
  const [editing_address_id, set_editing_id]     = use_state<string | null>(null);
  const [pending_delete_id, set_pending_delete]  = use_state<string | null>(null);
  const [attempted_submit, set_attempted_submit] = use_state(false);
  const [form_status, set_form_status]           = use_state("");
  const validation_errors                        = __validate_address(form_values);
  const visible_regencies                        = form_values.province_code
    ? __indonesia_regencies.filter(
        (regency) => regency.province_code === form_values.province_code,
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

  function __update_field(field_id: address_field_id, value: string) {

    set_form_values((current_values) => ({
      ...current_values,
      [field_id] : value,
    }));
    set_form_status("");

  }

  function __select_province(province_code: string) {

    set_form_values((current_values) => {
      const selected_regency = __indonesia_regencies.find(
        (regency) => regency.code === current_values.regency_code,
      );

      return {
        ...current_values,
        province_code,
        regency_code : selected_regency?.province_code === province_code
          ? current_values.regency_code
          : "",
      };
    });
    set_form_status("");

  }

  function __select_regency(regency_code: string) {

    const selected_regency = __indonesia_regencies.find(
      (regency) => regency.code === regency_code,
    );

    set_form_values((current_values) => ({
      ...current_values,
      province_code : selected_regency?.province_code
        ?? current_values.province_code,
      regency_code,
    }));
    set_form_status("");

  }

  function __reset_form() {

    set_form_values(__empty_address);
    set_editing_id(null);
    set_attempted_submit(false);
    set_form_status("");

  }

  function __edit_address(address_id: string) {

    const address = addresses.find((candidate) => candidate.id === address_id);

    if (!address) {
      return;
    }

    set_form_values({
      label         : address.label,
      phone         : address.phone,
      postal_code   : address.postal_code,
      province_code : address.province_code,
      recipient     : address.recipient,
      regency_code  : address.regency_code,
      street        : address.street,
    });
    set_editing_id(address.id);
    set_attempted_submit(false);
    set_form_status("");

  }

  function __handle_submit(event: form_event<HTMLFormElement>) {

    event.preventDefault();
    set_attempted_submit(true);

    if (Object.keys(validation_errors).length > 0) {
      return;
    }

    const normalized_address: profile_address_input = {
      label         : form_values.label.trim(),
      phone         : form_values.phone.trim(),
      postal_code   : form_values.postal_code.trim(),
      province_code : form_values.province_code,
      recipient     : form_values.recipient.trim(),
      regency_code  : form_values.regency_code,
      street        : form_values.street.trim(),
    };

    if (editing_address_id) {
      update_address(editing_address_id, normalized_address);
      set_form_status("Alamat diperbarui untuk sesi ini.");
    } else {
      add_address(normalized_address);
      set_form_status("Alamat ditambahkan untuk sesi ini.");
    }

    set_form_values(__empty_address);
    set_editing_id(null);
    set_attempted_submit(false);

  }

  function __confirm_remove(address_id: string) {

    remove_address(address_id);
    set_pending_delete(null);
    set_form_status("Alamat dihapus dari sesi ini.");

    if (editing_address_id === address_id) {
      set_form_values(__empty_address);
      set_editing_id(null);
    }

  }

  return (
    <div className="min-w-0">
      <header className="mb-[clamp(1.5rem,2.5vw,2.5rem)] grid grid-cols-[minmax(0,1fr)_minmax(15rem,20rem)] items-end gap-[clamp(1.5rem,3vw,3rem)] max-[1180px]:grid-cols-[minmax(0,1fr)_minmax(13rem,17rem)] max-[1180px]:gap-6 max-[820px]:grid-cols-1 max-[820px]:gap-3">
        <div>
          <span className="mb-[0.35rem] block text-[0.68rem] tracking-[0.12em] text-oxblood uppercase">Tujuan pengiriman</span>
          <h1 className="m-0 text-[clamp(2.75rem,4vw,4.5rem)] leading-[0.94] font-medium tracking-[-0.065em] max-[820px]:text-[clamp(2.5rem,12vw,3.25rem)]">Alamat tersimpan.</h1>
        </div>
        <p className="m-0 max-w-80 leading-normal text-ink-secondary max-[820px]:text-[0.85rem]">Kelola tujuan utama untuk mempercepat proses checkout.</p>
      </header>

      <div className="grid grid-cols-[minmax(15rem,0.68fr)_minmax(0,1.32fr)] items-start gap-[0.8rem] max-[820px]:grid-cols-1">
        <section className="grid gap-[0.8rem]" aria-label="Daftar alamat">
          {addresses.length ? addresses.map((address) => {
            const province = __indonesia_provinces.find(
              (candidate) => candidate.code === address.province_code,
            );
            const regency = __indonesia_regencies.find(
              (candidate) => candidate.code === address.regency_code,
            );
            const is_pending_delete = pending_delete_id === address.id;

            return (
              <article className="rounded-2xl border border-hairline bg-shell-raised p-[clamp(1.1rem,1.8vw,1.75rem)]" key={address.id}>
                <header className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-[0.55rem]">
                    <h2 className="m-0 text-[1.3rem]">{address.label}</h2>
                    {address.is_primary ? <span className="rounded-full bg-[rgba(113,27,41,0.1)] p-[0.4rem_0.55rem] text-[0.64rem] text-oxblood">Utama</span> : null}
                  </div>
                  {!address.is_primary ? (
                    <button className="min-h-11 border-0 bg-transparent px-[0.35rem] text-[0.7rem] text-ink-secondary transition-[background-color,border-color,color,opacity,transform] duration-[180ms] ease-[cubic-bezier(0.16,1,0.3,1)]" onClick={() => set_primary_address(address.id)} type="button">
                      Jadikan utama
                    </button>
                  ) : null}
                </header>
                <address className="my-5 flex flex-col not-italic leading-normal [&>span]:text-[0.78rem] [&>span]:text-ink-secondary">
                  <strong>{address.recipient}</strong>
                  <span>{address.street}</span>
                  <span>{regency?.name}, {province?.name} {address.postal_code}</span>
                  <span>{address.phone}</span>
                </address>
                <footer className="flex items-center justify-start gap-3 border-t border-hairline pt-2">
                  <button className="min-h-11 border-0 bg-transparent px-[0.35rem] text-[0.7rem] text-ink-secondary transition-[background-color,border-color,color,opacity,transform] duration-[180ms] ease-[cubic-bezier(0.16,1,0.3,1)]" onClick={() => __edit_address(address.id)} type="button">
                    Edit
                  </button>
                  {is_pending_delete ? (
                    <div className="flex items-center gap-1">
                      <button className="min-h-11 border-0 bg-transparent px-[0.35rem] text-[0.7rem] text-ink-secondary transition-[background-color,border-color,color,opacity,transform] duration-[180ms] ease-[cubic-bezier(0.16,1,0.3,1)]" onClick={() => set_pending_delete(null)} type="button">
                        Batal
                      </button>
                      <button className="min-h-11 border-0 bg-transparent px-[0.35rem] text-[0.7rem] text-oxblood transition-[background-color,border-color,color,opacity,transform] duration-[180ms] ease-[cubic-bezier(0.16,1,0.3,1)]" onClick={() => __confirm_remove(address.id)} type="button">
                        Konfirmasi hapus
                      </button>
                    </div>
                  ) : (
                    <button className="min-h-11 border-0 bg-transparent px-[0.35rem] text-[0.7rem] text-oxblood transition-[background-color,border-color,color,opacity,transform] duration-[180ms] ease-[cubic-bezier(0.16,1,0.3,1)]" onClick={() => set_pending_delete(address.id)} type="button">
                      Hapus
                    </button>
                  )}
                </footer>
              </article>
            );
          }) : (
            <p className="leading-normal text-ink-secondary">Belum ada alamat tersimpan.</p>
          )}
        </section>

        <form className="rounded-2xl border border-hairline bg-shell-raised p-[clamp(1.1rem,1.8vw,1.75rem)] max-[820px]:order-first" noValidate onSubmit={__handle_submit}>
          <header className="mb-5">
            <span className="mb-[0.35rem] block text-[0.68rem] tracking-[0.12em] text-oxblood uppercase">{editing_address_id ? "Edit alamat" : "Alamat baru"}</span>
            <h2 className="m-0 text-[clamp(1.35rem,2vw,2rem)] font-semibold tracking-[-0.045em]">{editing_address_id ? "Perbarui tujuan." : "Tambahkan tujuan."}</h2>
          </header>

          <div className="grid grid-cols-2 gap-[0.8rem] max-[820px]:grid-cols-1">
            {__address_fields.map((field) => {
              const error    = attempted_submit ? validation_errors[field.id] : undefined;
              const error_id = `address_${field.id}_error`;

              return (
                <label
                  className={[
                    "flex min-w-0 flex-col gap-[0.45rem] [&>span]:text-[0.74rem] [&>small]:text-[0.68rem] [&>small]:text-ink-secondary",
                    field.wide ? "col-span-full max-[820px]:col-auto" : "",
                  ].filter(Boolean).join(" ")}
                  htmlFor={`address_${field.id}`}
                  key={field.id}
                >
                  <span>{field.label}</span>
                  <input
                    aria-describedby={error ? error_id : undefined}
                    aria-invalid={Boolean(error)}
                    autoComplete={field.autocomplete}
                    className="min-h-12 w-full rounded-xl border border-transparent bg-shell px-[0.9rem] text-ink transition-[background-color,border-color,color,opacity,transform] duration-[180ms] ease-[cubic-bezier(0.16,1,0.3,1)] focus:border-transparent focus:shadow-[inset_0_0_0_2px_var(--color-focus)] focus:outline-0 aria-invalid:shadow-[inset_0_0_0_1px_var(--color-oxblood)]"
                    id={`address_${field.id}`}
                    inputMode={field.id === "phone" ? "tel" : field.id === "postal_code" ? "numeric" : "text"}
                    onChange={(event) => __update_field(field.id, event.target.value)}
                    placeholder={field.placeholder}
                    value={form_values[field.id]}
                  />
                  {error ? <small className="mt-[0.45rem] block text-[0.68rem] text-oxblood!" id={error_id}>{error}</small> : null}
                </label>
              );
            })}

            <div className="flex min-w-0 flex-col gap-[0.45rem] [&>span:first-child]:text-[0.74rem]">
              <span>Provinsi</span>
              {create_element(__dropdown<string>, {
                aria_label          : "Pilih provinsi alamat",
                class_name         : [
                  "relative w-full [&>button]:min-h-12 [&>button]:w-full [&>button]:justify-between [&>button]:rounded-xl [&>button]:border [&>button]:border-transparent [&>button]:bg-shell [&>button]:px-[0.9rem] [&>button]:text-ink [&>button]:transition-[background-color,border-color,color,opacity,transform] [&>button]:duration-[180ms] [&>button]:ease-[cubic-bezier(0.16,1,0.3,1)] [&>button]:focus-visible:border-transparent [&>button]:focus-visible:shadow-[inset_0_0_0_2px_var(--color-focus)] [&>button]:focus-visible:outline-0 [&>button>svg]:rotate-90 [&>button>svg]:transition-transform [&>button[aria-expanded=true]>svg]:-rotate-90 [&>div]:max-h-[21rem] [&>div]:min-w-full [&>div]:w-max [&>div>div[role=listbox]]:max-h-60 max-[820px]:[&>div]:w-full max-[820px]:[&>div]:max-w-[calc(100vw-4rem)]",
                  attempted_submit && validation_errors.province_code
                    ? "[&>button]:shadow-[inset_0_0_0_1px_var(--color-oxblood)]"
                    : "",
                ].filter(Boolean).join(" "),
                on_change          : __select_province,
                options            : __province_options,
                searchable         : true,
                search_placeholder : "Cari provinsi",
                value              : form_values.province_code,
              })}
              {attempted_submit && validation_errors.province_code ? (
                <small className="mt-[0.45rem] block text-[0.68rem] text-oxblood!">{validation_errors.province_code}</small>
              ) : null}
            </div>

            <div className="flex min-w-0 flex-col gap-[0.45rem] [&>span:first-child]:text-[0.74rem]">
              <span>Kota atau kabupaten</span>
              {create_element(__dropdown<string>, {
                aria_label          : "Pilih kota atau kabupaten alamat",
                class_name         : [
                  "relative w-full [&>button]:min-h-12 [&>button]:w-full [&>button]:justify-between [&>button]:rounded-xl [&>button]:border [&>button]:border-transparent [&>button]:bg-shell [&>button]:px-[0.9rem] [&>button]:text-ink [&>button]:transition-[background-color,border-color,color,opacity,transform] [&>button]:duration-[180ms] [&>button]:ease-[cubic-bezier(0.16,1,0.3,1)] [&>button]:focus-visible:border-transparent [&>button]:focus-visible:shadow-[inset_0_0_0_2px_var(--color-focus)] [&>button]:focus-visible:outline-0 [&>button>svg]:rotate-90 [&>button>svg]:transition-transform [&>button[aria-expanded=true]>svg]:-rotate-90 [&>div]:max-h-[21rem] [&>div]:min-w-full [&>div]:w-max [&>div>div[role=listbox]]:max-h-60 max-[820px]:[&>div]:w-full max-[820px]:[&>div]:max-w-[calc(100vw-4rem)]",
                  attempted_submit && validation_errors.regency_code
                    ? "[&>button]:shadow-[inset_0_0_0_1px_var(--color-oxblood)]"
                    : "",
                ].filter(Boolean).join(" "),
                on_change          : __select_regency,
                options            : regency_options,
                searchable         : true,
                search_placeholder : "Cari kota atau kabupaten",
                value              : form_values.regency_code,
              })}
              {attempted_submit && validation_errors.regency_code ? (
                <small className="mt-[0.45rem] block text-[0.68rem] text-oxblood!">{validation_errors.regency_code}</small>
              ) : null}
            </div>
          </div>

          <div className="mt-5 flex justify-end gap-[0.65rem] max-[360px]:flex-col max-[360px]:items-stretch max-[360px]:[&>button]:w-full">
            <button className="inline-flex min-h-11 items-center justify-center rounded-full border border-hairline bg-shell-raised px-[1.15rem] text-[0.8rem] text-ink transition-[background-color,border-color,color,opacity,transform] duration-[180ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-stage" onClick={__reset_form} type="button">
              Batalkan
            </button>
            <button className="inline-flex min-h-11 items-center justify-center rounded-full border border-ink bg-ink px-[1.15rem] text-[0.8rem] text-shell-raised transition-[background-color,border-color,color,opacity,transform] duration-[180ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-oxblood hover:bg-oxblood" type="submit">
              {editing_address_id ? "Simpan alamat" : "Tambahkan alamat"}
            </button>
          </div>
          <p aria-live="polite" className="mt-3 mb-0 min-h-4 text-right text-[0.72rem] text-oxblood" role="status">
            {form_status}
          </p>
        </form>
      </div>
    </div>
  );

}
