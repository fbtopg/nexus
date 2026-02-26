import { Mail, Linkedin, Twitter } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface ContactLink {
  label: string;
  href: string;
  icon: LucideIcon;
}

const CONTACT_LINKS: ContactLink[] = [
  {
    label: "fbtopg@gmail.com",
    href: "mailto:fbtopg@gmail.com",
    icon: Mail,
  },
  {
    label: "linkedin.com/in/geonu-bae-463485199",
    href: "https://linkedin.com/in/geonu-bae-463485199",
    icon: Linkedin,
  },
  {
    label: "@GurufinHQ",
    href: "https://x.com/GurufinHQ",
    icon: Twitter,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 bg-gray-950">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-50 mb-4">
          Let&apos;s Build Something Together
        </h2>
        <p className="text-gray-400 text-lg mb-12">
          Reach out via any of the channels below.
        </p>

        <div className="flex flex-col md:flex-row gap-4 justify-center">
          {CONTACT_LINKS.map((link) => {
            const Icon = link.icon;
            return (
              <a
                key={link.href}
                href={link.href}
                target={link.href.startsWith("mailto") ? undefined : "_blank"}
                rel={link.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                className="flex items-center gap-3 px-6 py-4 rounded-xl border border-gray-700 bg-gray-800 text-gray-300 hover:border-blue-500/50 hover:text-blue-400 transition-all"
              >
                <Icon size={20} className="shrink-0" />
                <span className="text-sm font-medium">{link.label}</span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
