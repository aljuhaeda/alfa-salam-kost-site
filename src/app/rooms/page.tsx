import { useId } from "react";
import type { Metadata } from "next";
import { supabase } from "@/lib/supabase";
import { isPlaceholder, RUKOST_PROPERTY, rupiah, whatsappLink } from "../config";
import ArchFrame from "../arch";
import Reveal from "../reveal";
import Star from "../star";
import StatusBadge, { type Availability } from "../status-badge";
import T from "../i18n";

export const revalidate = 60;

export const metadata: Metadata = { title: "Ketersediaan kamar" };

type PublicRoom = {
  property_name: string;
  room_number: string;
  room_type: string;
  rent_price: number;
  photo_url: string | null;
  description: string | null;
  availability: Availability;
  gender_policy: "women_only" | "men_only" | "mixed";
};

function RoomCard({ r, i }: { r: PublicRoom; i: number }) {
  const titleId = useId();
  const pending = isPlaceholder(r);
  const isRukost = r.property_name === RUKOST_PROPERTY;
  return (
    <li
      id={isRukost ? undefined : `kamar-${r.room_number}`}
      data-stagger
      style={{ "--s": Math.min(i, 8) } as React.CSSProperties}
      className="press card-hover flex scroll-mt-40 gap-4 rounded-xl border border-line bg-surface p-4"
    >
      <ArchFrame
        src={r.photo_url}
        alt={isRukost ? r.property_name : `${r.property_name} ${r.room_number}`}
        sizes="96px"
        className="w-24 shrink-0 self-start"
      />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <h3 id={titleId} className="font-display font-semibold">
          {isRukost ? (
            r.property_name
          ) : (
            <>
              <T k="rooms.room" /> {r.room_number}
              {!pending && (
                <span className="capitalize"> · {r.room_type.replace("_", " ")}</span>
              )}
            </>
          )}
        </h3>
        {pending ? (
          <p className="text-sm text-muted">
            <T k="rooms.pending" />
          </p>
        ) : (
          <>
            <p className="font-mono text-sm">
              {rupiah(r.rent_price)}
              <T k="perMonth" />
            </p>
            {r.description && (
              <p className="text-sm text-muted">{r.description}</p>
            )}
          </>
        )}
        <p className="text-sm text-muted">
          <T k={`gender.${r.gender_policy}`} />
        </p>
        <div className="mt-1">
          <StatusBadge status={r.availability} />
        </div>
        {/* Rukost has its own button below. The message stays Indonesian in
            both languages: the owner reads it. */}
        {r.availability === "available" && !isRukost && (
            <a
              href={whatsappLink(
                `Halo, saya tertarik kamar ${r.room_number} di ${r.property_name}`
              )}
              target="_blank"
              rel="noopener noreferrer"
              aria-describedby={titleId}
              className="flex min-h-11 w-fit items-center text-sm font-medium text-accent"
            >
              <span className="link-underline">
                <T k="rooms.ask" />
              </span>
            </a>
          )}
      </div>
    </li>
  );
}

function StringRule() {
  return (
    <div className="rule-line flex items-center gap-4">
      <span className="h-px flex-1 bg-line" />
      <Star className="h-3.5 w-3.5 text-sage/60" />
      <span className="h-px flex-1 bg-line" />
    </div>
  );
}

export default async function RoomsPage() {
  // Calls the SECURITY DEFINER function only -- rooms/tenants tables are
  // revoked from anon at the database level. See 0001_init.sql.
  const { data, error } = await supabase.rpc("public_rooms");
  if (error) throw new Error(error.message);

  const rooms = ((data ?? []) as PublicRoom[]).sort((a, b) =>
    a.room_number.localeCompare(b.room_number, "id", { numeric: true })
  );
  const kost = rooms.filter((r) => r.property_name !== RUKOST_PROPERTY);
  const rukost = rooms.filter((r) => r.property_name === RUKOST_PROPERTY);

  const byProperty = new Map<string, PublicRoom[]>();
  for (const r of kost) {
    const list = byProperty.get(r.property_name) ?? [];
    list.push(r);
    byProperty.set(r.property_name, list);
  }

  return (
    <>
      <div className="rise mx-auto flex w-full max-w-5xl flex-col gap-14 px-6 pt-12 pb-16 sm:pt-16">
        <div className="flex flex-col gap-3">
          <h1 className="font-display text-[clamp(2rem,5vw,3.25rem)] font-semibold tracking-[-0.02em]">
            <T k="rooms.title" />
          </h1>
          <p className="max-w-prose text-muted">
            <T k="rooms.intro" />
          </p>
        </div>

        {rooms.length === 0 && (
          <p className="text-muted">
            <T k="rooms.empty" />
          </p>
        )}

        {[...byProperty.entries()].map(([property, list], i) => (
          <Reveal
            as="section"
            key={property}
            className="flex flex-col gap-4"
          >
            {i > 0 && <StringRule />}
            <h2 className="font-display text-xl font-semibold">{property}</h2>
            <ul className="grid gap-3 md:grid-cols-2">
              {list.map((r, j) => (
                <RoomCard key={r.room_number} r={r} i={j} />
              ))}
            </ul>
          </Reveal>
        ))}

        {/* Rukost — whole-house rental, different business rule */}
        <Reveal as="section" id="rukost" className="flex scroll-mt-28 flex-col gap-4">
          <StringRule />
          <h2 className="font-display text-xl font-semibold">
            <T k="rukost.title" />
          </h2>
          <p className="max-w-prose text-muted">
            <T k="rukost.intro" />
          </p>
          {rukost.length === 0 ? (
            <p className="text-muted">
              <T k="rukost.empty" />
            </p>
          ) : (
            <ul className="flex flex-col gap-3">
              {rukost.map((r, j) => (
                <RoomCard key={r.room_number} r={r} i={j} />
              ))}
            </ul>
          )}
          <a
            href={whatsappLink(`Halo, saya tertarik sewa ${RUKOST_PROPERTY}`)}
            target="_blank"
            rel="noopener noreferrer"
            className="press btn-hover inline-flex min-h-11 w-fit items-center rounded-full bg-accent px-7 text-sm font-medium tracking-wide text-surface uppercase"
          >
            <T k="rukost.cta" />
          </a>
        </Reveal>
      </div>
      {/* Outside .rise: its leftover transform would break position: fixed. */}
      <a
        href={whatsappLink("Halo, saya mau tanya kamar di Alfa Salam Kost")}
        target="_blank"
        rel="noopener noreferrer"
        className="press fixed right-4 bottom-4 z-10 inline-flex min-h-12 items-center rounded-full bg-accent px-6 text-sm font-medium text-surface shadow-lg md:hidden"
      >
        <T k="rooms.chat" />
      </a>
    </>
  );
}
