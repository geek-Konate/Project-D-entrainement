import { useContext } from "react";
import { CharactereContect } from "../assets/context/CharactereContext";

export function useCharacterManage() {
  const {
    hardCharactere,
    sethardCharactere,
    apiCharactere,
    setApiCharactere,
    localCharactere,
    setLocalCharactere,
  } = useContext(CharactereContect);

  function deleteCharacter(id, from) {
    if (from === "manualDatas") {
      sethardCharactere(hardCharactere.filter((c) => c.id !== id));
    } else if (from === "apiDatas") {
      setApiCharactere(apiCharactere.filter((c) => c.id !== id));
    } else {
      setLocalCharactere(localCharactere.filter((c) => c.id !== id));
    }
  }

  return { deleteCharacter };
}
