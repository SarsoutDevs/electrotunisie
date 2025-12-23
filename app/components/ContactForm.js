"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object().shape({
  nom: yup
    .string()
    .min(4, "Le nom doit contenir au moins 4 caractères")
    .required("Nom requis"),
  email: yup.string().email("Email invalide").required("Email requis"),
  telephone: yup
    .string()
    .matches(/^(\+216)?[0-9]{8}$/, "Numéro de téléphone tunisien invalide")
    .required("Le numéro de téléphone est requis"),
  message: yup
    .string()
    .max(30, "Message max 30 caractères")
    .required("Message requis"),
});

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data) => {
    console.log("Formulaire soumis :", data);
    alert("Merci pour votre message !");
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white p-6 rounded-xl shadow-md space-y-4 max-w-lg mx-auto"
    >
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Nous contacter</h2>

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

      {/* Email */}
      <div className="flex flex-col">
        <label className="mb-1 font-medium text-gray-700">Email</label>
        <input
          type="email"
          {...register("email")}
          className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {errors.email && (
          <span className="text-red-500 text-sm">{errors.email.message}</span>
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

      {/* Message */}
      <div className="flex flex-col">
        <label className="mb-1 font-medium text-gray-700">Message</label>
        <textarea
          {...register("message")}
          rows={3}
          className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {errors.message && (
          <span className="text-red-500 text-sm">{errors.message.message}</span>
        )}
      </div>

      <button
        type="submit"
        className="w-full bg-primary text-white py-2 rounded-lg font-semibold hover:bg-secondary transition"
      >
        Envoyer
      </button>
    </form>
  );
}
