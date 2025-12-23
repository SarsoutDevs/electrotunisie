"use client";

import { useState } from "react";
import Link from "next/link";
import { Home, Package, UserPlus, Mail, Plug, Menu, X } from "lucide-react";

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="w-full bg-white border-t shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Plug className="w-6 h-6 text-blue-600" />
          <span className="font-semibold text-lg text-gray-800">
            ÉlectroMaison
          </span>
        </div>

        {/* Menu Desktop */}
        <ul className="hidden md:flex items-center gap-6">
          <NavItem href="/" icon={Home} label="Accueil" />
          <NavItem href="/produits" icon={Package} label="Produits" />
          <NavItem href="/inscription" icon={UserPlus} label="Inscription" />
          <NavItem href="/contact" icon={Mail} label="Contact" />
          <li>
            <Link
              href="#"
              className="px-4 py-2 rounded-lg border border-primary text-primary
                         hover:bg-primary hover:text-white transition"
            >
              Connexion
            </Link>
          </li>
        </ul>

        {/* Menu Mobile Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden flex items-center p-2 rounded hover:bg-gray-100"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Menu Mobile */}
      {isOpen && (
        <div className="md:hidden bg-white border-t px-6 pb-4 space-y-3">
          <NavItem href="/" icon={Home} label="Accueil" />
          <NavItem href="/produits" icon={Package} label="Produits" />
          <NavItem href="/inscription" icon={UserPlus} label="Inscription" />
          <NavItem href="/contact" icon={Mail} label="Contact" />
          <Link
            href="#"
            className="block px-4 py-2 rounded-lg border border-primary text-primary
                       hover:bg-primary hover:text-white transition text-center"
          >
            Connexion
          </Link>
        </div>
      )}
    </nav>
  );
}

/* Composant interne pour un item de menu */
function NavItem({ href, icon: Icon, label }) {
  return (
    <li>
      <Link
        href={href}
        className="flex items-center gap-2 text-primary font-medium hover:text-secondary transition"
      >
        {Icon && <Icon className="w-4 h-4" />}
        {label}
      </Link>
    </li>
  );
}
