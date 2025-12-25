import React, { useState } from "react";
import InputFrom from "./formComponents/InputFrom";
import ImageInput from "./formComponents/ImageInput";
import Generic from "./formComponents/Generic";
import { nanoid } from "nanoid";

export default function CreateCharactere() {
  const [name, setname] = useState("");
  const [image, setImage] = useState("");
  const [health, setHealth] = useState("");
  const [magic, setMagic] = useState("");
  const [power, setPower] = useState("");
  const [side, setSide] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const newCharactere = {
      id: nanoid(6),
      name,
      image,
      health: parseInt(health), // ✅ TOUJOURS "health" (avec 'l')
      magic: parseInt(magic), // ✅ TOUJOURS "magic" (sans 'e')
      power: parseInt(power),
      side,
      from: "lacalDatas",
    };

    console.log("📝 Données à sauvegarder:", newCharactere);

    try {
      const oldCharactere =
        JSON.parse(localStorage.getItem("caracteres")) || [];
      oldCharactere.push(newCharactere);
      localStorage.setItem("caracteres", JSON.stringify(oldCharactere));

      console.log("✅ Personnage sauvegardé !");

      // Reset
      setname("");
      setImage("");
      setHealth("");
      setMagic("");
      setPower("");
      setSide("");
    } catch (error) {
      console.error("Erreur:", error);
    }
  }
  return (
    <>
      <h1 className="text-4xl text-center mb-5">Nouveaux Personnages</h1>
      <form
        className="p-4 border border-grey-300 rounded"
        onSubmit={handleSubmit}
      >
        <Generic value={name} callback={setname} title="Nom" type="text" />
        <ImageInput image={image} setImage={setImage} />
        <Generic
          value={health}
          callback={setHealth}
          title="Santé"
          type="number"
        />
        <Generic
          value={magic}
          callback={setMagic}
          title="Magic"
          type="number"
        />
        <Generic
          value={power}
          callback={setPower}
          title="Power"
          type="number"
        />

        <InputFrom side={side} setSide={setSide} />
        <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded ml-5">
          Button
        </button>
      </form>
    </>
  );
}
