import { nanoid } from "nanoid";
import { createContext, useState, useEffect, Children } from "react";

export const CharactereContect = createContext();

const CharactereContectProvider = ({ children }) => {
  const [valeurTest, setValeurTest] = useState(120);

  function doubleValeurTest() {
    setValeurTest(valeurTest * 2);
  }

  const [hardCharactere, sethardCharactere] = useState([]);
  const [apiCharactere, setApiCharactere] = useState([]);
  const [localCharactere, setLocalCharactere] = useState([]);
  const [AllCharactere, setAllCharactere] = useState([]);
  const pathImage = "src/assets/images/personnages/";
  const url = "https://la-taverne.ducompagnon.fr/api/personnages";
  function addhardCharactere() {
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

  async function addApiCharactere() {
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
  function addLocalCHaractere() {
    setLocalCharactere(JSON.parse(localStorage.getItem("caracteres")) || []);
  }

  useEffect(() => {
    addhardCharactere();
    addApiCharactere();
    addLocalCHaractere();
  }, []);

  useEffect(() => {
    setAllCharactere([...hardCharactere, ...apiCharactere, ...localCharactere]);
  }, [hardCharactere, apiCharactere, localCharactere]);
  return (
    <CharactereContect.Provider
      value={{
        valeurTest,
        setValeurTest,
        doubleValeurTest,
        hardCharactere,
        sethardCharactere,
        apiCharactere,
        setApiCharactere,
        localCharactere,
        setLocalCharactere,
        AllCharactere,
        setAllCharactere,
      }}
    >
      {" "}
      {children}
    </CharactereContect.Provider>
  );
};

export default CharactereContectProvider;
