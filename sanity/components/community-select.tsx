"use client";

import { useEffect, useState } from "react";
import { Select, Stack, Text } from "@sanity/ui";
import { set, unset, type StringInputProps } from "sanity";
import { BACKEND_API_ROUTES, BACKEND_BASE_URL } from "@/lib/constants";

type Option = { slug: string; name: string };

/**
 * The Community field as a dropdown. Communities are managed in the admin
 * panel (/admin → Communities), so the list comes from there: one list to
 * keep, and a new community appears here as soon as it is added. The
 * stored value is the community's slug, as before.
 */
const CommunitySelect = (props: StringInputProps) => {
  const { value, onChange, elementProps } = props;
  const [options, setOptions] = useState<Option[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let live = true;
    fetch(BACKEND_BASE_URL + BACKEND_API_ROUTES.public.communities)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((json) => {
        if (!live) return;
        const list = (json.data?.communities ?? []) as Option[];
        setOptions(
          list
            .map(({ slug, name }) => ({ slug, name }))
            .sort((a, b) => a.name.localeCompare(b.name)),
        );
      })
      .catch(() => live && setFailed(true));
    return () => {
      live = false;
    };
  }, []);

  // A value set before this list existed, or for a community since removed.
  // Also shown while the list cannot load, so the saved value stays visible.
  const unknown = !!value && (options ? !options.some((o) => o.slug === value) : failed);

  return (
    <Stack gap={2}>
      <Select
        {...elementProps}
        value={value ?? ""}
        disabled={!options && !failed}
        onChange={(event) => {
          const next = event.currentTarget.value;
          onChange(next ? set(next) : unset());
        }}
      >
        <option value="">{options || failed ? "None" : "Loading communities…"}</option>
        {unknown && (
          <option value={value}>
            {value}
            {options ? " (not in the communities list)" : ""}
          </option>
        )}
        {options?.map((o) => (
          <option key={o.slug} value={o.slug}>
            {o.name}
          </option>
        ))}
      </Select>
      {failed && (
        <Text size={1} muted>
          Could not load the communities list. Try reloading the studio.
        </Text>
      )}
    </Stack>
  );
};

export default CommunitySelect;
