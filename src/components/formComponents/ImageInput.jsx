import React, { useEffect, useState } from "react";

export default function ImageInput({ image, setImage }) {
  const url = "https://la-taverne.ducompagnon.fr/api/images";

  const [avatar, setAvatar] = useState([]);
  useEffect(() => {
    apiImage();
  }, []);

  async function apiImage() {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error("Errors lors du  chargement des données dans l'api");
      }
      const data = await response.json();
      console.log(data);
      setAvatar(data);
    } catch (error) {
      console.log("ERREUR DE CHARGEMENT ! ", error);
    }
  }
  return (
    <>
      <div>
        <label htmlFor="side" className="mb-2 bolck">
          Avatar :
        </label>
        <select
          name="image"
          id="image"
          value={image}
          required
          className="border border-gray-300 rounded w-full p-2 mb-4"
          onChange={(e) => setImage(e.target.value)}
        >
          <option value="">Choisisez votre avatar</option>
          {avatar.map((imageClasse, index) => (
            <option key={index} value={imageClasse.url}>
              {imageClasse.name}
            </option>
          ))}
        </select>
      </div>
    </>
  );
}
