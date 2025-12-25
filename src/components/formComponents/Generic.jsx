import React from "react";

export default function Generic({ value, constante, callback, type, title }) {
  return (
    <>
      <div>
        <label htmlFor={constante} className="mb-2 bolck">
          {title} :
        </label>
        <input
          type={type}
          id={constante}
          name={constante}
          value={value}
          required
          className="border border-gray-300 rounded w-full p-2 mb-4"
          onChange={(e) => callback(e.target.value)}
        />
      </div>
    </>
  );
}
