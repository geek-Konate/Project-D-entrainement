import React from "react";
import Cards from "../components/Cards";
import { useContext } from "react";
import { CharactereContect } from "../assets/context/CharactereContext";
export default function AllCharacteres() {
  const { AllCharactere } = useContext(CharactereContect);
  console.log("tous les donnes : ", AllCharactere);
  return (
    <div>
      <h1 className="text-4xl text-center mb-4">Tous les Personnages</h1>
      <div className="flex flex-wrap gap-3  justify-center align-items">
        {AllCharactere.map((onCharactere, id) => (
          <Cards key={onCharactere.id} charactere={onCharactere} />
        ))}
      </div>
    </div>
  );
}
