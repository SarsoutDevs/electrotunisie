import { Zap, WashingMachine, Refrigerator } from "lucide-react";
import NavBar from "./NavBar";

export default function Header() {
  return (
    <header className="w-full py-6 bg-gray-100 border-b">
      <div className="flex items-center justify-center gap-4">
        {/* Icônes électroménager */}
        <Zap className="w-8 h-8 text-yellow-500" />
        <WashingMachine className="w-8 h-8 text-gray-600" />
        <Refrigerator className="w-8 h-8 text-blue-500" />

        {/* Titre */}
        <h1 className={`text-3xl font-bold text-gray-800 font-roboto`}>
          ÉlectroMaison
        </h1>
      </div>
    </header>
  );
}
