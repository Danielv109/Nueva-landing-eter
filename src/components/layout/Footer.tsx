import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Instagram, LinkedIn } from "@/components/ui/Icons";
import { contactEmail, footerColumns } from "@/lib/content";

const socials = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/eteermx",
    Icon: Instagram,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/eter-mx",
    Icon: LinkedIn,
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface/40">
      <Container className="py-6">
        <div className="grid gap-x-6 gap-y-6 lg:grid-cols-[1.6fr_repeat(4,1fr)]">
          <div className="flex flex-col gap-1.5">
            <Link href="/" aria-label="ETER — inicio" className="flex items-center gap-2">
              <span className="relative block h-12 w-12 shrink-0">
                <Image
                  src="/logo-eter-icon.png"
                  alt=""
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </span>
              <span className="relative block h-12 w-[128px]">
                <Image
                  src="/logo-eter.png"
                  alt="ETER"
                  fill
                  sizes="128px"
                  className="object-contain object-left"
                />
              </span>
            </Link>
            <p className="max-w-xs text-[13px] leading-relaxed text-muted">
              SaaS médico: expediente digital, agenda y citas por WhatsApp con IA,
              para médicos y clínicas.
            </p>
            <a
              href={`mailto:${contactEmail}`}
              className="text-[13px] text-muted transition-colors hover:text-foreground"
            >
              {contactEmail}
            </a>
            <div className="mt-0.5 flex items-center gap-2">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-8 w-8 items-center justify-center rounded-md border border-border text-muted transition-colors hover:border-border-strong hover:text-foreground"
                >
                  <Icon width={16} height={16} />
                </a>
              ))}
            </div>
          </div>

          {footerColumns.map((col) => (
            <div key={col.heading} className="flex flex-col gap-2">
              <h3 className="text-[13px] font-medium text-foreground">
                {col.heading}
              </h3>
              <ul className="flex flex-col gap-1.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[13px] text-muted transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-col items-center justify-between gap-2 border-t border-border pt-4 text-[12px] text-subtle sm:flex-row">
          <p>© {new Date().getFullYear()} ETER. Todos los derechos reservados.</p>
          <p>Victoria de Durango, Durango, México</p>
        </div>
      </Container>
    </footer>
  );
}
