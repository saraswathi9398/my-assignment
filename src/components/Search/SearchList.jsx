import { useState } from "react";

const names = ["Saraswathi", "Ravi", "Kiran", "Vasundharaa"];

export default function SearchList() {
  const [q, setQ] = useState("");

  const highlight = (text) => {
    if (!q) return text;
    return text.split(new RegExp(`(${q})`, "gi")).map((p, i) =>
      p.toLowerCase() === q.toLowerCase()
        ? <b key={i} className="text-blue-600">{p}</b>
        : p
    );
  };

  const filtered = names.filter(n =>
    n.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div className="p-4 border mt-4">
      <input onChange={e => setQ(e.target.value)} />
      <p>Results: {filtered.length}</p>
      {filtered.map(n => <div key={n}>{highlight(n)}</div>)}
    </div>
  );
}
