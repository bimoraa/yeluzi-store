"use client";

import {
  createContext as create_context,
  createElement as create_element,
  type ReactNode as react_node,
  useContext    as use_context,
  useState      as use_state,
} from "react";

export type profile_identity = {
  avatar_src : string;
  bio        : string;
  email      : string;
  handle     : string;
  member_tag : string;
  name       : string;
  phone      : string;
};

export type profile_update = Pick<
  profile_identity,
  "bio" | "email" | "name" | "phone"
>;

export type profile_address_input = {
  label         : string;
  phone         : string;
  postal_code   : string;
  province_code : string;
  recipient     : string;
  regency_code  : string;
  street        : string;
};

export type profile_address = profile_address_input & {
  id         : string;
  is_primary : boolean;
};

export type profile_order = {
  color_label : string;
  date        : string;
  id          : string;
  product_id  : string;
  quantity    : number;
  size        : string;
  status      : string;
  total       : string;
  tracking    : readonly string[];
};

type profile_context_value = {
  add_address         : (input: profile_address_input) => void;
  addresses           : readonly profile_address[];
  orders              : readonly profile_order[];
  profile             : profile_identity;
  remove_address      : (id: string) => void;
  saved_product_ids   : readonly string[];
  set_avatar          : (src: string, is_object_url?: boolean) => void;
  set_primary_address : (id: string) => void;
  toggle_saved        : (product_id: string) => void;
  update_address      : (id: string, input: profile_address_input) => void;
  update_profile      : (input: profile_update) => void;
};

const __initial_profile: profile_identity = {
  avatar_src : "/assets/profiles/avatar.png",
  bio        : "Suka potongan rileks dan bahan yang awet dipakai harian.",
  email      : "nadia@yeluzi.id",
  handle     : "@nadiapratama",
  member_tag : "Anggota sejak 2026",
  name       : "Nadia Pratama",
  phone      : "+62 812 3456 7890",
};

const __initial_addresses: readonly profile_address[] = [
  {
    id            : "addr-home",
    is_primary    : true,
    label         : "Rumah",
    phone         : "+62 812 3456 7890",
    postal_code   : "40286",
    province_code : "32",
    recipient     : "Nadia Pratama",
    regency_code  : "3273",
    street        : "Jl. Podomoro Park Blok C No. 18, Buahbatu",
  },
];

const __initial_orders: readonly profile_order[] = [
  {
    color_label : "Oxblood",
    date        : "31 Juli 2026",
    id          : "YLZ-2026-0731",
    product_id  : "varsity-jacket",
    quantity    : 1,
    size        : "L",
    status      : "Dalam perjalanan",
    total       : "Rp1.890.000",
    tracking    : [
      "Pesanan dikonfirmasi",
      "Dikemas di studio Yeluzi",
      "Diserahkan ke kurir",
    ],
  },
];

const __initial_saved_ids: readonly string[] = [
  "varsity-jacket",
  "heavyweight-tee",
];

const __profile_context = create_context<profile_context_value | null>(null);

/**
 * @description Provides session-only customer profile state across /profile routes.
 */
export function __profile_provider({
  children,
}: {
  children : react_node;
}) {

  const [profile, set_profile]                     = use_state<profile_identity>(__initial_profile);
  const [addresses, set_addresses]                 = use_state<readonly profile_address[]>(__initial_addresses);
  const [saved_product_ids, set_saved_product_ids] = use_state<readonly string[]>(__initial_saved_ids);

  function add_address(input: profile_address_input) {

    const id = `addr-${Date.now()}`;
    set_addresses((current) => [
      ...current,
      {
        ...input,
        id,
        is_primary : current.length === 0,
      },
    ]);

  }

  function update_address(id: string, input: profile_address_input) {

    set_addresses((current) =>
      current.map((address) =>
        address.id === id ? { ...address, ...input } : address));

  }

  function remove_address(id: string) {

    set_addresses((current) => {
      const next = current.filter((address) => address.id !== id);
      if (next.length > 0 && !next.some((address) => address.is_primary)) {
        return next.map((address, index) => ({
          ...address,
          is_primary : index === 0,
        }));
      }
      return next;
    });

  }

  function set_primary_address(id: string) {

    set_addresses((current) =>
      current.map((address) => ({
        ...address,
        is_primary : address.id === id,
      })));

  }

  function toggle_saved(product_id: string) {

    set_saved_product_ids((current) =>
      current.includes(product_id)
        ? current.filter((id) => id !== product_id)
        : [...current, product_id]);

  }

  function update_profile(input: profile_update) {

    set_profile((current) => ({ ...current, ...input }));

  }

  function set_avatar(src: string, _is_object_url?: boolean) {

    set_profile((current) => ({ ...current, avatar_src : src }));

  }

  return create_element(
    __profile_context.Provider,
    {
      value : {
        add_address,
        addresses,
        orders : __initial_orders,
        profile,
        remove_address,
        saved_product_ids,
        set_avatar,
        set_primary_address,
        toggle_saved,
        update_address,
        update_profile,
      },
    },
    children,
  );

}

/**
 * @description Reads customer profile state from the nearest profile provider.
 */
export function __use_profile(): profile_context_value {

  const value = use_context(__profile_context);

  if (!value) {
    throw new Error("__use_profile must be used inside __profile_provider");
  }

  return value;

}
