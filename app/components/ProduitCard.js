import Image from "next/image";
import Link from "next/link";

export default function ProduitCard({ produit }) {
  return (
    <div
      className="bg-white border rounded-xl shadow-sm
                 hover:shadow-md transition overflow-hidden"
    >
      {/* Image */}
      <div className="relative w-full h-48 bg-gray-100 flex items-center justify-center">
        <Image
          src={`/${produit.image}`}
          alt={produit.nom}
          fill
          className="object-contain"
        />
      </div>

      {/* Contenu */}
      <div className="p-4 space-y-2">
        <h3 className="text-lg font-semibold text-gray-800">{produit.nom}</h3>

        <p className="text-sm text-secondary">{produit.categorie}</p>

        <p className="text-primary font-bold text-lg">{produit.prix} TND</p>
      </div>

      {/* Bouton Détails */}
      <Link
        href={`/produits/${produit.id}`}
        className="mt-4 block w-full mx-auto text-center bg-primary text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition"
      >
        Détails
      </Link>
    </div>
  );
}
