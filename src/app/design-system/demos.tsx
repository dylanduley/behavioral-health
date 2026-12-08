"use client";

import { useState } from "react";
import { Bell, Lock } from "lucide-react";
import { Segmented, Switch } from "@/components/ui/field";
import { List, ListRow } from "@/components/ui/list";

/** Live examples of the interactive list controls. */
export function ListDemo() {
  const [share, setShare] = useState(true);
  const [remind, setRemind] = useState(false);
  const [theme, setTheme] = useState<"system" | "light" | "dark">("system");
  return (
    <List>
      <ListRow href="/design-system" icon={Lock} tone="teal" title="Row with a link" description="Icon tile, title, description and a chevron." />
      <ListRow icon={Bell} tone="amber" title="Row with a switch" description="The whole row is the setting." trailing={<Switch checked={remind} onChange={setRemind} label="Example reminder" />} />
      <ListRow title="Share mood check-ins" description="No icon is fine when a group is all toggles." trailing={<Switch checked={share} onChange={setShare} label="Example sharing" />} />
      <ListRow title="Theme" trailing={<Segmented label="Example theme" value={theme} options={[["system", "Auto"], ["light", "Light"], ["dark", "Dark"]] as const} onChange={setTheme} />} />
    </List>
  );
}
