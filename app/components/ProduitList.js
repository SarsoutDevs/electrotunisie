import ProduitCard from "./ProduitCard";

export default function ProduitList({ produits }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {produits.map((produit) => (
        <ProduitCard key={produit.id} produit={produit} />
      ))}
    </div>
  );
}
