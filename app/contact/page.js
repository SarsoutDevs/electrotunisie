import Image from "next/image";
import ContactForm from "../components/ContactForm";

export default function ContactPage() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-10 space-y-12">
      {/* Infos de contact fictives */}
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div className="space-y-4">
          <h1 className="text-3xl font-bold text-gray-800">
            Contactez ElectroTunisie
          </h1>
          <p className="text-gray-700">
            Adresse : 123 Rue de l’Électro, Tunis, Tunisie
          </p>
          <p className="text-gray-700">Téléphone : +216 71 234 567</p>
          <p className="text-gray-700">Email : support@electrotunisie.tn</p>
        </div>
        <div className="relative w-full h-64 md:h-80 rounded-xl overflow-hidden">
          <Image
            src="/entrepot.jpg"
            alt="Entrepôt ElectroTunisie"
            fill
            className="object-cover"
          />
        </div>
      </div>

      {/* Formulaire */}
      <ContactForm />
    </section>
  );
}
