import { useState } from "react";

export default function AddHabit({ onAdd }) {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    onAdd(input);
    setInput("");
  };

  return (
    <form onSubmit={handleSubmit} className="card">
      <h3>Add New Habit</h3>
      <input
        type="text"
        placeholder="Enter habit name"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{ padding: "8px", width: "100%", marginBottom: "10px" }}
      />

      <button type="submit">Add Habit</button>
    </form>
  );
}
