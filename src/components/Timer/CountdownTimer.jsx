import { useEffect, useState } from "react";

export default function CountdownTimer() {
  const [time, setTime] = useState(10000);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!active) return;

    const id = setInterval(() => {
      setTime(t => Math.max(0, t - 10));
    }, 10);

    return () => clearInterval(id);
  }, [active]);

  return (
    <div className="p-4 border mt-4">
      <h3>{(time / 1000).toFixed(2)} sec</h3>
      <button onClick={() => setActive(true)}>Start</button>
      <button onClick={() => setActive(false)}>Pause</button>
    </div>
  );
}
