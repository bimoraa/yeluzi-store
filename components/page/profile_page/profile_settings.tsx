"use client";

import {
  createElement as create_element,
  type ChangeEvent as change_event,
  type FormEvent   as form_event,
  useState        as use_state,
} from "react";

import {
  type profile_update,
  __use_profile,
} from "@/components/page/profile_page/profile_state";
import { __avatar } from "@/components/ui/avatar";

type profile_field_id = "email" | "name" | "phone";

type profile_form_field = {
  autocomplete : string;
  id           : profile_field_id;
  input_mode?  : "email" | "tel" | "text";
  label        : string;
  placeholder  : string;
  type?        : "email" | "tel" | "text";
};

type profile_validation_errors = Partial<Record<keyof profile_update, string>>;

const __avatar_max_bytes = 5 * 1024 * 1024;
const __avatar_file_types = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
]);
const __email_pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const __profile_form_fields: readonly profile_form_field[] = [
  {
    autocomplete : "name",
    id           : "name",
    label        : "Nama lengkap",
    placeholder  : "Nama yang tampil di akun",
  },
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

function __validate_profile(profile: profile_update) {

  const errors: profile_validation_errors = {};
  const phone_digits = profile.phone.replace(/\D/g, "");

  if (profile.name.trim().length < 2) {
    errors.name = "Nama harus memiliki setidaknya 2 karakter.";
  }

  if (!__email_pattern.test(profile.email.trim())) {
    errors.email = "Masukkan alamat email yang valid.";
  }

  if (phone_digits.length < 10 || phone_digits.length > 15) {
    errors.phone = "Nomor telepon harus berisi 10–15 angka.";
  }

  if (profile.bio.trim().length < 10) {
    errors.bio = "Bio harus memiliki setidaknya 10 karakter.";
  }

  if (profile.bio.length > 160) {
    errors.bio = "Bio tidak boleh lebih dari 160 karakter.";
  }

  return errors;

}

/**
 * @description Renders the session-only customer profile settings form.
 * @returns Editable identity fields and local avatar preview controls.
 */
export function __profile_settings() {

  const {
    profile,
    set_avatar,
    update_profile,
  } = __use_profile();
  const [form_values, set_form_values] = use_state<profile_update>({
    bio   : profile.bio,
    email : profile.email,
    name  : profile.name,
    phone : profile.phone,
  });
  const [avatar_error, set_avatar_error] = use_state("");
  const [form_status, set_form_status]   = use_state("");
  const validation_errors               = __validate_profile(form_values);
  const is_valid                        = Object.keys(validation_errors).length === 0;
  const is_dirty                        = form_values.bio !== profile.bio
    || form_values.email !== profile.email
    || form_values.name !== profile.name
    || form_values.phone !== profile.phone;

  function __update_field(field_id: keyof profile_update, value: string) {

    set_form_values((current_values) => ({
      ...current_values,
      [field_id] : value,
    }));
    set_form_status("");

  }

  function __handle_avatar_change(event: change_event<HTMLInputElement>) {

    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    if (!__avatar_file_types.has(file.type)) {
      set_avatar_error("Gunakan file JPEG, PNG, atau WebP.");
      event.target.value = "";
      return;
    }

    if (file.size > __avatar_max_bytes) {
      set_avatar_error("Ukuran foto tidak boleh lebih dari 5 MB.");
      event.target.value = "";
      return;
    }

    set_avatar_error("");
    set_avatar(URL.createObjectURL(file), true);
    event.target.value = "";

  }

  function __handle_submit(event: form_event<HTMLFormElement>) {

    event.preventDefault();

    if (!is_valid || !is_dirty) {
      return;
    }

    update_profile({
      bio   : form_values.bio.trim(),
      email : form_values.email.trim(),
      name  : form_values.name.trim(),
      phone : form_values.phone.trim(),
    });
    set_form_status("Perubahan profil tersimpan untuk sesi ini.");

  }

  function __reset_form() {

    set_form_values({
      bio   : profile.bio,
      email : profile.email,
      name  : profile.name,
      phone : profile.phone,
    });
    set_form_status("");

  }

  return (
    <div className="min-w-0">
      <header className="mb-[clamp(1.5rem,2.5vw,2.5rem)] grid grid-cols-[minmax(0,1fr)_minmax(15rem,20rem)] items-end gap-[clamp(1.5rem,3vw,3rem)] max-[1180px]:grid-cols-[minmax(0,1fr)_minmax(13rem,17rem)] max-[1180px]:gap-6 max-[820px]:grid-cols-1 max-[820px]:gap-3">
        <div>
          <span className="mb-[0.35rem] block text-[0.68rem] tracking-[0.12em] text-oxblood uppercase">Identitas akun</span>
          <h1 className="m-0 text-[clamp(2.75rem,4vw,4.5rem)] leading-[0.94] font-medium tracking-[-0.065em] max-[820px]:text-[clamp(2.5rem,12vw,3.25rem)]">Pengaturan profil.</h1>
        </div>
        <p className="m-0 max-w-80 leading-normal text-ink-secondary max-[820px]:text-[0.85rem]">Perubahan berlaku selama kamu tetap berada dalam sesi ini.</p>
      </header>

      <section className="mb-[0.8rem] flex items-center gap-5 rounded-2xl border border-hairline bg-shell-raised p-[clamp(1.1rem,1.8vw,1.75rem)] max-[820px]:items-start" aria-labelledby="profile_photo_title">
        {create_element(__avatar, {
          alt        : `Foto profil ${profile.name}`,
          class_name : "shrink-0 border border-hairline bg-stage",
          size       : 104,
          src        : profile.avatar_src,
        })}
        <div>
          <h2 className="m-0 text-[1.35rem]" id="profile_photo_title">Foto profil</h2>
          <p className="mt-[0.35rem] mb-3 text-[0.76rem] text-ink-secondary">JPEG, PNG, atau WebP. Maksimal 5 MB.</p>
          <label className="relative inline-flex min-h-11 cursor-pointer items-center justify-center rounded-full border border-hairline bg-shell-raised px-[1.15rem] text-[0.76rem] text-ink transition-[background-color,border-color,color,opacity,transform] duration-[180ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-stage focus-within:outline-3 focus-within:outline-offset-4 focus-within:outline-focus">
            <span>Ganti foto</span>
            <input
              className="absolute size-px opacity-0"
              accept="image/jpeg,image/png,image/webp"
              aria-describedby={avatar_error ? "profile_avatar_error" : undefined}
              onChange={__handle_avatar_change}
              type="file"
            />
          </label>
          {avatar_error ? (
            <span className="mt-[0.45rem] block text-[0.68rem] text-oxblood!" id="profile_avatar_error" role="alert">
              {avatar_error}
            </span>
          ) : null}
        </div>
      </section>

      <form className="rounded-2xl border border-hairline bg-shell-raised p-[clamp(1.1rem,1.8vw,1.75rem)]" noValidate onSubmit={__handle_submit}>
        <div className="grid grid-cols-2 gap-[0.8rem] max-[820px]:grid-cols-1">
          {__profile_form_fields.map((field) => {
            const error_id = `profile_${field.id}_error`;
            const error    = validation_errors[field.id];

            return (
              <label className="flex min-w-0 flex-col gap-[0.45rem] [&>small]:text-[0.68rem] [&>small]:text-ink-secondary" htmlFor={`profile_${field.id}`} key={field.id}>
                <span className="text-[0.74rem]">{field.label}</span>
                <input
                  aria-describedby={error ? error_id : undefined}
                  aria-invalid={Boolean(error)}
                  autoComplete={field.autocomplete}
                  className="min-h-12 w-full rounded-xl border border-transparent bg-shell px-[0.9rem] text-ink transition-[background-color,border-color,color,opacity,transform] duration-[180ms] ease-[cubic-bezier(0.16,1,0.3,1)] focus:border-transparent focus:shadow-[inset_0_0_0_2px_var(--color-focus)] focus:outline-0 aria-invalid:shadow-[inset_0_0_0_1px_var(--color-oxblood)]"
                  id={`profile_${field.id}`}
                  inputMode={field.input_mode}
                  onChange={(event) => __update_field(field.id, event.target.value)}
                  placeholder={field.placeholder}
                  type={field.type ?? "text"}
                  value={form_values[field.id]}
                />
                {error ? <small className="mt-[0.45rem] block text-[0.68rem] text-oxblood!" id={error_id}>{error}</small> : null}
              </label>
            );
          })}

          <label className="col-span-full flex min-w-0 flex-col gap-[0.45rem] max-[820px]:col-auto [&>small]:text-[0.68rem] [&>small]:text-ink-secondary" htmlFor="profile_bio">
            <span className="text-[0.74rem]">Bio singkat</span>
            <textarea
              aria-describedby="profile_bio_hint"
              aria-invalid={Boolean(validation_errors.bio)}
              className="min-h-24 w-full resize-y rounded-xl border border-transparent bg-shell px-[0.9rem] py-[0.85rem] leading-[1.45] text-ink transition-[background-color,border-color,color,opacity,transform] duration-[180ms] ease-[cubic-bezier(0.16,1,0.3,1)] focus:border-transparent focus:shadow-[inset_0_0_0_2px_var(--color-focus)] focus:outline-0 aria-invalid:shadow-[inset_0_0_0_1px_var(--color-oxblood)]"
              id="profile_bio"
              maxLength={160}
              onChange={(event) => __update_field("bio", event.target.value)}
              rows={4}
              value={form_values.bio}
            />
            <small id="profile_bio_hint">
              {validation_errors.bio ?? `${form_values.bio.length}/160 karakter`}
            </small>
          </label>
        </div>

        <div className="mt-5 flex justify-end gap-[0.65rem] max-[360px]:flex-col max-[360px]:items-stretch max-[360px]:[&>button]:w-full">
          <button className="inline-flex min-h-11 items-center justify-center rounded-full border border-hairline bg-shell-raised px-[1.15rem] text-[0.8rem] text-ink transition-[background-color,border-color,color,opacity,transform] duration-[180ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-stage" onClick={__reset_form} type="button">
            Batalkan
          </button>
          <button className="inline-flex min-h-11 items-center justify-center rounded-full border border-ink bg-ink px-[1.15rem] text-[0.8rem] text-shell-raised transition-[background-color,border-color,color,opacity,transform] duration-[180ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-oxblood hover:bg-oxblood disabled:cursor-not-allowed disabled:opacity-[0.42]" disabled={!is_dirty || !is_valid} type="submit">
            Simpan perubahan
          </button>
        </div>
        <p aria-live="polite" className="mt-3 mb-0 min-h-4 text-right text-[0.72rem] text-oxblood" role="status">
          {form_status}
        </p>
      </form>
    </div>
  );

}
