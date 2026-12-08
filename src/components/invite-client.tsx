"use client";

import { useState } from "react";
import { Mail, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label, TextInput } from "@/components/ui/field";
import { sectionLabel } from "@/components/page-header";
import { useStore } from "@/lib/store";
import { shortDate } from "@/lib/utils";
import { useToast } from "@/components/toast";

export function InviteClient() {
  const { state, addInvite, removeInvite } = useStore();
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const valid = name.trim() && /^\S+@\S+\.\S+$/.test(email.trim());

  return (
    <section aria-labelledby="invite" className="space-y-3">
      <h2 id="invite" className={sectionLabel}>Invite a client</h2>
      <Card className="p-5">
        <form onSubmit={(e) => { e.preventDefault(); if (valid) { addInvite(name.trim(), email.trim()); setName(""); setEmail(""); toast("Invite sent (demo)"); } }}>
          <div className="grid gap-4 md:grid-cols-[1fr_1fr_auto] md:items-end">
            <div>
              <Label htmlFor="in">Name</Label>
              <TextInput id="in" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div>
              <Label htmlFor="ie">Email</Label>
              <TextInput id="ie" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <Button type="submit" className="h-12" disabled={!valid}><Mail aria-hidden size={16} /> Send invite</Button>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">Demo only. No email is sent.</p>
        </form>
      </Card>
      {state.invites.length > 0 && (
        <ul className="space-y-2" aria-label="Pending invites">
          {state.invites.map((i) => (
            <li key={i.id}>
              <Card className="flex items-center justify-between p-4">
                <div>
                  <p className="font-medium">{i.name} <span className="text-sm font-normal text-muted-foreground">· Invite pending</span></p>
                  <p className="text-sm text-muted-foreground">{i.email} · sent {shortDate(i.sentOn)}</p>
                </div>
                <Button variant="ghost" size="sm" aria-label={`Cancel invite for ${i.name}`} onClick={() => removeInvite(i.id)}><X aria-hidden size={16} /></Button>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
