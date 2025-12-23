import Link from "next/link";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-gray-100 border-t mt-12">
      <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Texte */}
        <p className="text-gray-700 text-sm">ElectroTunisie © 2025</p>

        {/* Lien Contact */}
        <Link
          href="/contact"
          className="text-gray-700 text-sm font-medium
                     hover:text-secondary transition"
        >
          Contact
        </Link>

        {/* Réseaux sociaux */}
        <div className="flex items-center gap-4">
          <SocialIcon href="#" icon={<Facebook />} />
          <SocialIcon href="#" icon={<Twitter />} />
          <SocialIcon href="#" icon={<Instagram />} />
          <SocialIcon href="#" icon={<Linkedin />} />
        </div>
      </div>
    </footer>
  );
}

/* Composant interne */
function SocialIcon({ href, icon }) {
  return (
    <Link
      href={href}
      className="text-gray-600 hover:text-secondary transition"
      aria-label="Réseau social"
    >
      <span className="w-5 h-5 block">{icon}</span>
    </Link>
  );
}
