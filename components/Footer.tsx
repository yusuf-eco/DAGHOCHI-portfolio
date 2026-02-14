import Link from "next/link";
import { Instagram, Mail } from "lucide-react";

const FOOTER_LINKS = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/daghochi",
    icon: Instagram,
    external: true,
  },
  {
    name: "Email",
    href: "mailto:daghochi@gmail.com",
    icon: Mail,
    external: false,
  },
];

export function Footer() {
  return (
    <footer className="border-t border-zinc-800/50 bg-[#0a0a0a] py-14 px-4">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-8 text-center">
        <p className="font-serif text-sm tracking-[0.28em] text-zinc-500">
          ALHABIB HSSEINE
        </p>
        <div
          className="flex items-center justify-center gap-8"
          aria-label="Contact links"
        >
          {FOOTER_LINKS.map(({ name, href, icon: Icon, external }) => (
            <Link
              key={name}
              href={href}
              {...(external && {
                target: "_blank",
                rel: "noopener noreferrer",
              })}
              className="flex items-center gap-2 text-zinc-400 transition-colors hover:text-white"
              aria-label={name}
            >
              <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden />
              <span className="text-sm tracking-wide">{name}</span>
            </Link>
          ))}
        </div>
        <p className="text-xs text-zinc-600">
          © {new Date().getFullYear()} Alhabib Hsseine. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
