import DetailsProduitCard from "@/app/components/DetailProduitCard";
import produits from "../../data/produits";

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const produit = produits.find((p) => p.id === parseInt(resolvedParams.id));
  if (!produit) return { title: "Produit non trouvé" };

  return {
    title: produit.nom,
    description: produit.description,
  };
}

export default async function ProduitDetailPage({ params }) {
  const resolvedParams = await params;
  const produit = produits.find((p) => p.id === parseInt(resolvedParams.id));

  if (!produit) {
    return (
      <div className="max-w-4xl mx-auto py-20 text-center text-gray-700">
        Produit introuvable.
      </div>
    );
  }

  return (
    <section className="py-10 px-6">
      <DetailsProduitCard produit={produit} />
    </section>
  );
}
