"use client";

import { useEffect, useState } from "react";
import { Segmented, Switch } from "@/components/ui/field";
import { List, ListRow } from "@/components/ui/list";

export type Theme = "system" | "light" | "dark";
export interface Appearance { theme: Theme; text: 100 | 112 | 125; contrast: boolean }

const KEY = "steady-appearance";
export const defaults: Appearance = { theme: "system", text: 100, contrast: false };

export function applyAppearance(a: Appearance) {
  const d = document.documentElement;
  d.classList.remove("light", "dark", "contrast");
  if (a.theme !== "system") d.classList.add(a.theme);
  if (a.contrast) d.classList.add("contrast");
  d.style.fontSize = a.text === 100 ? "" : `${a.text}%`;
}

export function readAppearance(): Appearance {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...defaults, ...(JSON.parse(raw) as Partial<Appearance>) } : defaults;
  } catch {
    return defaults;
  }
}

export function saveAppearance(a: Appearance) {
  try {
    localStorage.setItem(KEY, JSON.stringify(a));
  } catch {
    /* ignore */
  }
}

export function AppearanceSettings() {
  const [a, setA] = useState<Appearance>(defaults);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setA({ ...defaults, ...(JSON.parse(raw) as Partial<Appearance>) });
    } catch {
      /* ignore */
    }
  }, []);

  const update = (patch: Partial<Appearance>) => {
    const next = { ...a, ...patch };
    setA(next);
    applyAppearance(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  };

  return (
    <List>
      <ListRow
        title="Theme"
        trailing={<Segmented label="Theme" value={a.theme} options={[["system", "Auto"], ["light", "Light"], ["dark", "Dark"]] as const} onChange={(theme) => update({ theme })} />}
      />
      <ListRow
        title="Text size"
        trailing={<Segmented label="Text size" value={a.text} options={[[100, "A"], [112, "A+"], [125, "A++"]] as const} onChange={(text) => update({ text })} />}
      />
      <ListRow
        title="Higher contrast"
        description="Darker text and borders."
        trailing={<Switch checked={a.contrast} onChange={(contrast) => update({ contrast })} label="Higher contrast" />}
      />
    </List>
  );
}
