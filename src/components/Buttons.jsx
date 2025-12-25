import React from "react";

export default function Buttons({ children, color, onClick }) {
  return (
    <div>
      <button
        className={`p-2 py-2 ${color} rounded-lg font-bold hover:border-red-400 hover:opacity-20 duration-700`}
        onClick={onClick}
      >
        {children}
      </button>
    </div>
  );
}
