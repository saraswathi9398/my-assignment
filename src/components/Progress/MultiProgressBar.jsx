import { useState } from "react";

export default function MultiProgressBar() {
  const [values, setValues] = useState([20, 40, 60]);

  const avg = values.reduce((a, b) => a + b, 0) / values.length;

  return (
    <div className="p-4 border mt-4">
      {values.map((v, i) => (
        <input
          key={i}
          type="number"
          value={v}
          onChange={e => {
            const newVals = [...values];
            newVals[i] = Number(e.target.value);
            setValues(newVals);
          }}
        />
      ))}

      <div className="h-4 bg-gray-200 mt-2">
        <div
          style={{ width: `${avg}%` }}
          className={avg < 40 ? "bg-red-500 h-4" : "bg-green-500 h-4"}
        />
      </div>
    </div>
  );
}
