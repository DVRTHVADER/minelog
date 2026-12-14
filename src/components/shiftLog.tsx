import React, { useState } from "react";

type ShiftEntry = { id: number; date: string; truck: string; tonnes: number };

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("de-DE", { timeZone: "UTC" });
}

function ShiftLog() {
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

  const total = entries.reduce((sum, entry) => sum + entry.tonnes, 0);

  return (
    <div>
      <h1>Schichtprotokoll</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Datum
          <input name="date" type="date" required />
        </label>
        <label>
          Fahrzeug
          <input name="truck" type="text" placeholder="z. B. LKW 12" required />
        </label>
        <label>
          Tonnen
          <input name="log" type="number" min="0.01" step="any" required />
        </label>
        <button type="submit">Eintrag hinzufügen</button>
      </form>

      <p>Insgesamt bewegte Tonnen: {total.toLocaleString("de-DE")}</p>

      {entries.length === 0 ? (
        <p>Noch keine Einträge.</p>
      ) : (
        <ul>
          {entries.map((entry) => (
            <li key={entry.id}>
              {formatDate(entry.date)} - {entry.truck} -{" "}
              {entry.tonnes.toLocaleString("de-DE")} Tonnen
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ShiftLog;
