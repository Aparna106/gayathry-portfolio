import Link from "next/link";
import { NAV_ITEMS, SITE } from "@/constants/site";
import { Container } from "../shared/Container";
import { Divider } from "../shared/Divider";

export function Footer() {
  return (
    <footer className="border-t border-champagne/10 bg-rich-black py-16 md:py-20">
      <Container>
        <div className="grid gap-12 md:grid-cols-4 md:gap-8">
          <div>
            <p className="font-serif text-lg uppercase tracking-[0.12em] text-ivory">
              {SITE.name}
            </p>
            <p className="editorial-caption mt-3 max-w-[16rem]">
              Luxury marketing, brand storytelling, and editorial craft.
            </p>
          </div>

          <div>
            <p className="editorial-kicker mb-4">Navigate</p>
            <ul className="space-y-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-sans text-sm text-champagne/70 transition-colors hover:text-gold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="editorial-kicker mb-4">Contact</p>
            <a
              href={`mailto:${SITE.email}`}
              className="block font-sans text-sm text-champagne/70 transition-colors hover:text-gold"
            >
              {SITE.email}
            </a>
          </div>

          <div>
            <p className="editorial-kicker mb-4">Connect</p>
            <a
              href={SITE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans text-sm text-champagne/70 transition-colors hover:text-gold"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <Divider className="my-12" />

        <p className="text-center font-serif text-sm italic text-champagne/50">
          Thank you for reading.
        </p>
        <p className="mt-3 text-center editorial-caption">
          © {new Date().getFullYear()} {SITE.name}. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
