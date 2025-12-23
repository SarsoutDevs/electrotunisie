"use client"; // nécessaire pour le bouton interatif

import Image from "next/image";

export default function DetailsProduitCard({ produit }) {
  const handleAcheter = () => {
    alert(`Produit "${produit.nom}" ajouté au panier !`);
  };

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md overflow-hidden flex flex-col md:flex-row gap-6 p-6">
      {/* Image */}
      <div className="relative w-full md:w-1/2 h-64 md:h-auto">
        <Image
          src={`/${produit.image}`}
          alt={produit.nom}
          fill
          className="object-contain"
        />
      </div>

      {/* Informations */}
      <div className="flex-1 space-y-4">
        <h1 className="text-2xl font-bold text-gray-800">{produit.nom}</h1>
        <p className="text-gray-600">{produit.description}</p>
        <p className="text-primary font-bold text-xl">{produit.prix} TND</p>
        <p className="text-secondary">Catégorie : {produit.categorie}</p>

        <button
          onClick={handleAcheter}
          className="mt-4 px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-secondary transition"
        >
          Acheter
        </button>
      </div>
    </div>
  );
}
