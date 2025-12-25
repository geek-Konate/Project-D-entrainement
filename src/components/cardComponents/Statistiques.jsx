import React, { useState } from "react";

export default function Statistiques({ stat, value, unit }) {
  const [values, setValue] = useState(value);
  return (
    <div className="flex justify-between">
      <p className="font-bold">{stat}</p>
      <div className="flex">
        <div className="cursor-pointer" onClick={() => setValue(values - 2)}>
          💙
        </div>
        <p>
          {values} {unit}
        </p>
        <div className="cursor-pointer" onClick={() => setValue(values + 2)}>
          💙
        </div>
      </div>
    </div>
  );
}
