import React, { useEffect, useState } from "react";
import { data } from "react-router-dom";

export default function InputFrom({ side, setSide }) {
  const url = "https://la-taverne.ducompagnon.fr/api/classes";
  const [xplus, setXplus] = useState([]);

  useEffect(() => {
    apiDonner();
  }, []);

  async function apiDonner() {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error("Errors lors du  chargement des données dans l'api");
      }
      const data = await response.json();
      console.log(data);
      setXplus(data);
    } catch (error) {
      console.log("ERREUR DE CHARGEMENT ! ", error);
    }
  }
  return (
    <div>
      <div>
        <label htmlFor="side" className="mb-2 bolck">
          Side :
        </label>
        <select
          name="side"
          id="side"
          value={side}
          required
          className="border border-gray-300 rounded w-full p-2 mb-4"
          onChange={(e) => setSide(e.target.value)}
        >
          <option value="">Choisisez...</option>
          {xplus.map((classe) => (
            <option key={classe.id} value={classe.side}>
              {classe.side}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
