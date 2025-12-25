import React from "react";
import { Link } from "react-router-dom";
export default function ErrorPage() {
  return (
    <div>
      <h1 className="text-center">Je sens qu'on es perdu ... ?</h1>
      <Link to="/">
        <p className="text-center text-xl">Retour a l'accueil !</p>
      </Link>
    </div>
  );
}
