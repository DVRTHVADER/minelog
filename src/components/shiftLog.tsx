import React from "react";
import { useState } from "react";

function ShiftLog() {
  type ShiftEntry = { id: number; date: string; truck: string; tonnes: number };
  const [entries, setEntries] = useState<ShiftEntry[]>([]);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newEntry: ShiftEntry = {
      id: Date.now(),
      date: formData.get("date") as string,
      truck: formData.get("truck") as string,
      tonnes: Number(formData.get("log")),
    };
    setEntries((currentEntries) => [...currentEntries, newEntry]);
    e.currentTarget.reset();
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label>
          Log Entry:
          <input name="date" type="date" />
          <input name="truck" type="text" />
          <input name="log" type="number" />
        </label>
        <button type="submit">Add log</button>
      </form>
      <div>
        <p>
          Total Tonnes Moved:{" "}
          {entries.reduce((total, entry) => total + entry.tonnes, 0)}
        </p>
      </div>
      <div>
        <ul>
          {entries.map((entry) => (
            <li key={entry.id}>
              {entry.date} - {entry.truck} - {entry.tonnes} tonnes
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default ShiftLog;
