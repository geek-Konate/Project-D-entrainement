import { nanoid } from "nanoid";

function addhardCharactere(sethardCharactere) {
  sethardCharactere([
    {
      id: nanoid(6),
      image: pathImage + "heros.jpg",
      name: "MARLEY",
      heath: 50,
      magie: 80,
      power: 20,
      from: "manualDatas",
    },
    {
      id: nanoid(6),
      image: pathImage + "magicienne.jpg",
      name: "NAD",
      heath: 50,
      magie: 100,
      power: 120,
      from: "manualDatas",
    },
  ]);
}

async function addApiCharactere(setApiCharactere) {
  const url = "https://la-taverne.ducompagnon.fr/api/personnages";
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`problème de connexion au http : , ${response.status}`);
    }
    const data = await response.json();
    console.log(data);
    setApiCharactere(data);
    const characterewhitImagePath = data.map((charactere) => ({
      ...charactere,
      image: `${pathImage}${charactere.image}`,
      from: "apiDatas",
      side: charactere.side_name,
      id: nanoid(6),
    }));
    setApiCharactere(characterewhitImagePath);
  } catch (error) {
    console.error("Erreur lors de la eccupératœion des données : ", error);
  }
}
function addLocalCHaractere(setLocalCharactere) {
  setLocalCharactere(JSON.parse(localStorage.getItem("caracteres")) || []);
}
