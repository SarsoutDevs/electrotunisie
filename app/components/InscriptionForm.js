"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object().shape({
  nom: yup
    .string()
    .min(5, "Le nom doit contenir au moins 5 caractères")
    .required("Nom requis"),
  telephone: yup
    .string()
    .matches(/^\d{8}$/, "Le téléphone doit contenir 8 chiffres")
    .required("Téléphone requis"),
  motDePasse: yup
    .string()
    .min(6, "Le mot de passe doit contenir au moins 6 caractères")
    .required("Mot de passe requis"),
  confirmation: yup
    .string()
    .oneOf(
      [yup.ref("motDePasse"), null],
      "Les mots de passe ne correspondent pas"
    )
    .required("Confirmation requise"),
  acceptCGV: yup
    .bool()
    .oneOf([true], "Vous devez accepter les conditions de vente"),
});

export default function InscriptionForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data) => {
    console.log("Inscription :", data);
    alert("Inscription réussie !");
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-lg mx-auto bg-white p-6 rounded-xl shadow-md space-y-4"
    >
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Inscription</h2>

      {/* Nom */}
      <div className="flex flex-col">
        <label className="mb-1 font-medium text-gray-700">Nom</label>
        <input
          type="text"
          {...register("nom")}
          className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {errors.nom && (
          <span className="text-red-500 text-sm">{errors.nom.message}</span>
        )}
      </div>

      {/* Téléphone */}
      <div className="flex flex-col">
        <label className="mb-1 font-medium text-gray-700">Téléphone</label>
        <input
          type="tel"
          {...register("telephone")}
          className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {errors.telephone && (
          <span className="text-red-500 text-sm">
            {errors.telephone.message}
          </span>
        )}
      </div>

      {/* Mot de passe */}
      <div className="flex flex-col">
        <label className="mb-1 font-medium text-gray-700">Mot de passe</label>
        <input
          type="password"
          {...register("motDePasse")}
          className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {errors.motDePasse && (
          <span className="text-red-500 text-sm">
            {errors.motDePasse.message}
          </span>
        )}
      </div>

      {/* Confirmation */}
      <div className="flex flex-col">
        <label className="mb-1 font-medium text-gray-700">
          Confirmation du mot de passe
        </label>
        <input
          type="password"
          {...register("confirmation")}
          className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {errors.confirmation && (
          <span className="text-red-500 text-sm">
            {errors.confirmation.message}
          </span>
        )}
      </div>

      {/* Acceptation CGV */}
      <div className="flex items-center gap-2">
        <input type="checkbox" {...register("acceptCGV")} />
        <label className="text-gray-700 text-sm">
          J’accepte les conditions de vente
        </label>
      </div>
      {errors.acceptCGV && (
        <span className="text-red-500 text-sm">{errors.acceptCGV.message}</span>
      )}

      <button
        type="submit"
        className="w-full bg-primary text-white py-2 rounded-lg font-semibold hover:bg-secondary transition"
      >
        S’inscrire
      </button>
    </form>
  );
}
