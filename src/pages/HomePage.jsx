import React, { useEffect } from "react";
import Cards from "../components/Cards";
import { useContext } from "react";
import { CharactereContect } from "../assets/context/CharactereContext";
import { nanoid } from "nanoid";
export default function HomePage() {
  const { valeurTest, setValeurTest, doubleValeurTest, hardCharactere } =
    useContext(CharactereContect);
  useEffect(() => {
    console.log(hardCharactere);
  }, [hardCharactere]);
  return (
    <div>
      <h1 className="bg-[#ffa300] p-4 rounded-lg shadow-lg m-10 w-fit font-bold">
        Bonjours les fighers
      </h1>
      <div className="flex align-items justify-center gap-8 flex-wrap">
        {hardCharactere.map((onCharactere, index) => (
          <Cards key={index} charactere={onCharactere} />
        ))}
      </div>
      <p className="m-4 font-bold">La Valeur Test Est de : {valeurTest}</p>
      <button
        className="p-2 text-white rounded-xl bg-neutral-500 m-4"
        onClick={() => setValeurTest(valeurTest + 5)}
      >
        Ajoutez 5
      </button>

      <button
        className="p-2 text-white rounded-xl bg-neutral-500 m-4"
        onClick={() => doubleValeurTest()}
      >
        Doublez La valeur
      </button>
    </div>
  );
}
