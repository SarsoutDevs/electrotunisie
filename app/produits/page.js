import produits from "../data/produits";
import ProduitList from "../components/ProduitList";

export default function ProduitsPage() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-10">
      {/* Titre */}
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Nos Produits</h1>

      {/* Liste des produits */}
      <ProduitList produits={produits} />
    </section>
  );
}
