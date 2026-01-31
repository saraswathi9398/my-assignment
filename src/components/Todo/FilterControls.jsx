export default function FilterControls({ setFilter }) {
  return (
    <div className="mt-2">
      {["all", "active", "completed"].map(f => (
        <button
          key={f}
          onClick={() => setFilter(f)}
          className="mr-2 text-sm underline"
        >
          {f}
        </button>
      ))}
    </div>
  );
}
