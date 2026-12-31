import Link from "next/link";
import { MAPS_URL, whatsappLink } from "./config";
import Star from "./star";
import T from "./i18n";

const LINK = "flex min-h-11 w-fit items-center text-muted hover:text-accent md:min-h-8";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      {/* Extra room at the bottom on phones: /rooms has a fixed chat button. */}
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-6 pt-12 pb-24 text-sm sm:grid-cols-[2fr_1fr_1fr] md:pb-12">
        <div className="flex flex-col gap-3">
          <p className="flex items-center gap-2 font-display text-base font-semibold">
            <Star className="h-4 w-4 text-sage" />
            Alfa Salam Kost
          </p>
          <address className="max-w-xs text-muted not-italic">
            <T k="contact.address.body" />
          </address>
        </div>
        <nav aria-label="Footer" className="flex flex-col">
          <Link href="/rooms" className={LINK}>
            <T k="nav.rooms" />
          </Link>
          <Link href="/rooms#rukost" className={LINK}>
            Rukost
          </Link>
          <Link href="/contact" className={LINK}>
            <T k="nav.contact" />
          </Link>
        </nav>
        <div className="flex flex-col">
          <a
            href={whatsappLink("Halo, saya mau tanya kamar di Alfa Salam Kost")}
            target="_blank"
            rel="noopener noreferrer"
            className={LINK}
          >
            <T k="rooms.chat" />
          </a>
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className={LINK}>
            <T k="maps" />
          </a>
        </div>
      </div>
    </footer>
  );
}
