import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <section
      className="w-full h-[70vh] flex items-center justify-center
                 bg-cover bg-center relative"
      style={{
        backgroundImage: "url('/banner-electro.jpg')",
      }}
    >
      {/* Overlay pour lisibilité */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Contenu */}
      <div className="relative z-10 text-center px-6">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Bienvenue chez ElectroTunisie
        </h1>

        <p className="text-lg text-gray-200 mb-8">
          Votre spécialiste en électroménager moderne et fiable
        </p>

        {/* Boutons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/produits"
            className="px-6 py-3 rounded-lg bg-primary text-white font-semibold
                       hover:bg-secondary transition text-center"
          >
            Voir les produits
          </Link>

          <Link
            href="/contact"
            className="px-6 py-3 rounded-lg border border-white text-white font-semibold
                       hover:bg-white hover:text-gray-900 transition text-center"
          >
            Contactez-nous
          </Link>
        </div>
      </div>
    </section>
  );
}
