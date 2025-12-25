import React, { useContext, useEffect, useState } from "react";
import Cards from "../components/Cards";
import { Link } from "react-router-dom";
import { CharactereContect } from "../assets/context/CharactereContext";

export default function LocalCharacteresPages() {
  const { localCharactere } = useContext(CharactereContect);

  console.log("🔍 LocalCharacteres:", localCharactere);

  return (
    <>
      <h1 className="text-4xl text-center font-bold mb-7">
        Les Personnages Locaux
      </h1>

      <div className="flex justify-center items-center">
        <Link to="/nouveaux-personnages">
          <button className="p-3 bg-neutral-200 border-2 border-b-2 rounded-xl font-bold mb-8 hover:bg-violet-800 duration-500 hover:text-[#fff]">
            Ajouter Un Personnage
          </button>
        </Link>
      </div>

      {/* ✅ CORRECTION : Vérification avant le map */}
      {localCharactere &&
      Array.isArray(localCharactere) &&
      localCharactere.length > 0 ? (
        <div className="flex flex-wrap gap-3 justify-center">
          {localCharactere.map((onCharactere) => (
            <Cards key={onCharactere.id} charactere={onCharactere} />
          ))}
        </div>
      ) : (
        <div className="text-center text-gray-500 mt-8">
          {!localCharactere
            ? "Chargement..."
            : "Aucun personnage sauvegardé localement."}
        </div>
      )}
    </>
  );
}
