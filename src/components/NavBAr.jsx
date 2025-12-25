import React from "react";
import { Link, NavLink } from "react-router-dom";
export default function NavBAr() {
  const navItems = [
    { text: "Acceuil", path: "/" },
    { text: "Tous les combatants", path: "/tous-les-personnages" },
    { text: "Contact", path: "/truc" },
    { text: "Nouveaux", path: "/nouveaux-personnages" },
    { text: "Les Ajouts", path: "/LEs Ajouts" },
    { text: "Combattants", path: "/tous-les-combattants" },
  ];
  return (
    <nav className="p-4 mb-100 , m-3 border-2 border-bottom shadoww">
      <div className="container flex justify-between  mx-auto">
        <Link to="/">La caverne des combattant</Link>
        <div className="flex gap-3">
          {navItems.map((Items) => (
            <NavLink
              to={Items.path}
              className={({ isActive }) =>
                `text-xl ${isActive ? `underline` : ""}`
              }
            >
              {Items.text}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}
