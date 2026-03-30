import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Mail, Facebook } from "lucide-react";
import { LOGO_URL } from "@/lib/utils";

const NAV = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Admission", href: "/admission" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact Us", href: "/contact-us" },
];

export function Footer() {
  return (
    <footer
      className="section-x py-12 md:py-16"
      style={{ background: "var(--cta-bg)" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand column */}
          <div>
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="relative w-10 h-10">
                <Image src={LOGO_URL} alt="Christina Memorial Higher Secondary School" fill className="object-contain" />
              </div>
              <div>
                <span
                  className="font-display font-700 text-base block leading-tight"
                  style={{ color: "var(--cta-text)" }}
                >
                  Christina Memorial
                </span>
                <span
                  className="text-[10px] tracking-widest uppercase"
                  style={{ color: "var(--gold)" }}
                >
                  Higher Secondary School
                </span>
              </div>
            </Link>
            <p
              className="text-xs leading-relaxed max-w-xs"
              style={{ color: "rgba(247,242,232,0.55)" }}
            >
              Committed to academic excellence, discipline, and holistic student development. Preparing confident and responsible leaders since 1998.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4
              className="text-xs uppercase tracking-widest font-semibold mb-4"
              style={{ color: "var(--gold)" }}
            >
              Navigate
            </h4>
            <ul className="flex flex-col gap-2.5">
              {NAV.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-xs transition-colors hover:text-[var(--gold)]"
                    style={{ color: "rgba(247,242,232,0.60)" }}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="text-xs uppercase tracking-widest font-semibold mb-4"
              style={{ color: "var(--gold)" }}
            >
              Contact
            </h4>
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" style={{ color: "var(--gold)" }} />
                <p className="text-xs leading-relaxed" style={{ color: "rgba(247,242,232,0.60)" }}>
                  Aoyimti, Dimapur – 797115
                  <br />
                  Nagaland, India
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-3.5 h-3.5 flex-shrink-0" style={{ color: "var(--gold)" }} />
                <a
                  href="tel:+919436211550"
                  className="text-xs transition-colors hover:text-[var(--gold)]"
                  style={{ color: "rgba(247,242,232,0.60)" }}
                >
                  +91 9436211550
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-3.5 h-3.5 flex-shrink-0" style={{ color: "var(--gold)" }} />
                <a
                  href="mailto:cmhssdimapur@gmail.com"
                  className="text-xs transition-colors hover:text-[var(--gold)]"
                  style={{ color: "rgba(247,242,232,0.60)" }}
                >
                  cmhssdimapur@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Facebook className="w-3.5 h-3.5 flex-shrink-0" style={{ color: "var(--gold)" }} />
                <a
                  href="https://www.facebook.com/christinamemorialschool"
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs transition-colors hover:text-[var(--gold)]"
                  style={{ color: "rgba(247,242,232,0.60)" }}
                >
                  facebook.com/christinamemorialschool
                </a>
              </div>
            </div>
          </div>
        </div>

        <div
          className="pt-6 border-t flex flex-col sm:flex-row justify-between items-center gap-2"
          style={{ borderColor: "rgba(247,242,232,0.10)" }}
        >
          <p className="text-xs" style={{ color: "rgba(247,242,232,0.35)" }}>
            © {new Date().getFullYear()} Christina Memorial Higher Secondary School. All Rights Reserved.
          </p>
          <p className="text-xs" style={{ color: "rgba(247,242,232,0.35)" }}>
            Est. 1998 · Aoyimti, Dimapur, Nagaland
          </p>
        </div>
      </div>
    </footer>
  );
}
