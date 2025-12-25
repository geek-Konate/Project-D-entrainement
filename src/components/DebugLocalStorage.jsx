// Composant DebugLocalStorage.jsx
import React from "react";

export default function DebugLocalStorage() {
  const [personnages, setPersonnages] = React.useState([]);

  React.useEffect(() => {
    const saved = localStorage.getItem("caracteres");
    if (saved) {
      setPersonnages(JSON.parse(saved));
    }
  }, []);

  return (
    <div className="p-4 border-2 border-red-500 m-4">
      <h2 className="text-xl font-bold mb-4">
        🔍 DEBUG - Personnages dans localStorage ({personnages.length})
      </h2>
      {personnages.map((perso, index) => (
        <div key={index} className="border p-2 mb-2">
          <p>
            <strong>Nom:</strong> {perso.name}
          </p>

          <p>
            <strong>Santé:</strong> {perso.health || perso.heath || "N/A"}
          </p>
          <p>
            <strong>Magie:</strong> {perso.magic || perso.magie || "N/A"}
          </p>
          <p>
            <strong>Power:</strong> {perso.power}
          </p>
          <p>
            <strong>Side:</strong> {perso.side}
          </p>
        </div>
      ))}
    </div>
  );
}
