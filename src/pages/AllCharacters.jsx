import React, { useEffect, useState } from "react";
import Cards from "../components/Cards";
import { useContext } from "react";
import { CharactereContect } from "../assets/context/CharactereContext";
export default function AllCharacters() {
  const [bateaux, setBateuax] = useState(0);

  const { apiCharactere } = useContext(CharactereContect);

  return (
    <>
      <h1 className="text-4xl text-center mb-4">Tous les Personnages</h1>
      <p
        className="text-xl cursor-pointer"
        onClick={() => setBateuax(bateaux + 1)}
      >
        page :{bateaux}
      </p>
      <div className="flex flex-wrap gap-3  justify-center align-items">
        {apiCharactere.map((onCharactere, id) => (
          <Cards key={onCharactere.id} charactere={onCharactere} />
        ))}
      </div>
    </>
  );
}
