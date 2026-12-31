// Shared constants for the public site. Kept in one place so the same
// owner-supplied link / business string isn't re-pasted per page.
export const MAPS_URL = "https://maps.app.goo.gl/MQBGqnYfbb9m3Ei87";

// The whole-house rental. Rows with this property_name follow a different
// business rule (mixed-occupancy) and render in their own section.
export const RUKOST_PROPERTY = "Alfa Salam Rukost";

export const WHATSAPP_CONTACTS = [
  { name: "Bu Atin", number: "6281219533455" },
  { name: "Alfa Salam Kost", number: "6282210434840" },
];

/** Chat link to the first contact, with the message already typed. */
export const whatsappLink = (text: string) =>
  `https://wa.me/${WHATSAPP_CONTACTS[0].number}?text=${encodeURIComponent(text)}`;

/** A room still on its seed text: its type and rent aren't the owner's yet, so
    neither is shown. Ends once the description is edited in
    the dashboard, so set the rent at the same time. */
export const isPlaceholder = (r: { description: string | null }) =>
  r.description?.startsWith("Placeholder room") ?? false;

export const rupiah = (n: number) => `Rp${n.toLocaleString("id-ID")}`;
