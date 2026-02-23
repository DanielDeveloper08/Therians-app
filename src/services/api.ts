import type { Pack, TherianEvent, TherianUser, PackMember } from "@/types";

export async function fetchPacks(): Promise<Pack[]> {
  const res = await fetch(`${import.meta.env.VITE_APP_URL_API}/packs`);
  return res.json();
}

export async function fetchEvents(): Promise<TherianEvent[]> {
  const res = await fetch(`${import.meta.env.VITE_APP_URL_API}/events`);
  return res.json();
}

export async function ensureUserExists(user: TherianUser): Promise<void> {
  await fetch(`${import.meta.env.VITE_APP_URL_API}/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  });
}

export async function joinPack(
  packId: string,
  userId: string,
): Promise<boolean> {
  const res = await fetch(`${import.meta.env.VITE_APP_URL_API}/packs/join`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ pack_id: packId, user_id: userId }),
  });
  return res.ok;
}

export async function joinEvent(
  eventId: string,
  userId: string,
): Promise<boolean> {
  const res = await fetch(`${import.meta.env.VITE_APP_URL_API}/events/join`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ event_id: eventId, user_id: userId }),
  });
  return res.ok;
}

export async function fetchPackMembers(packId: string): Promise<PackMember[]> {
  const res = await fetch(
    `${import.meta.env.VITE_APP_URL_API}/packs/${packId}/members`,
  );
  return res.json();
}
