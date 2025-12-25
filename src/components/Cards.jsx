import React, { useState } from "react";
import Statistiques from "./cardComponents/Statistiques";
import Buttons from "./Buttons";
import { useCharacterManage } from "../services/useCharacterManage";
export default function Cards({ charactere }) {
  const { deleteCharacter } = useCharacterManage();
  console.table(charactere);
  const [atk, setAtk] = useState(50);
  let pv = 50;
  function upheath() {
    return (pv += 5);
    console.log(pv);
  }

  function downheath() {
    return (pv -= 5);
  }

  const allStatistiques = [
    {
      stat: "Santé",
      value: charactere.health, // ✅ "health" (avec 'l')
      unit: "PV",
    },
    {
      stat: "Magie",
      value: charactere.magic, // ✅ "magic" (sans 'e')
      unit: "PM",
    },
    {
      stat: "Puissance",
      value: charactere.power,
      unit: "ATK",
    },
  ];

  return (
    <>
      <div
        className={`flex flex-col w-[250px] h-[400px] shadoww border-2 rounded-xl ${charactere.side}shadow`}
      >
        <div className="w-[250] h-[350] overflow-hidden">
          <img
            src={charactere.image} // Utilise l'URL ou le chemin complet enregistré
            alt={charactere.name}
            className="object-cover duration-500 hover:scale-105"
          />
        </div>
        <div className="p-2">
          <div className="flex justify-between items-center">
            <h3 className="text-center">{charactere.name}</h3>
            <p className=" text-[#008] ">{charactere.from}</p>
          </div>
          <div className="flex flex-col">
            {allStatistiques.map((elements, index) => (
              <Statistiques
                stat={elements.stat}
                value={elements.value}
                unit={elements.unit}
              />
            ))}
          </div>

          <div className="flex justify-between mt-3">
            <Buttons
              color="bg-blue-500 "
              onClick={() => updateCharacter(charactere.id, charactere.from)}
            >
              Modifier
            </Buttons>
            <Buttons
              color="bg-orange-500"
              onClick={() => deleteCharacter(charactere.id)}
            >
              Suprimer
            </Buttons>
          </div>
        </div>
      </div>
    </>
  );
}
