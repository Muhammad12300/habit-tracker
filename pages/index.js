import Navbar from "../components/Navbar";
import { useState } from "react";

export default function Home() {
  const quotes = [
    "Small steps every day!",
    "Discipline is choosing what you want most.",
    "Stay consistent.",
    "Your habits shape your future."
  ];

  const [quote, setQuote] = useState(quotes[0]);

  return (
    <>
      <Navbar />
      <div className="container">
        <h1>Wellness & Habit Tracker</h1>
        <p>Welcome to your dashboard!</p>

        <div className="card">
          <h3>Motivational Quote</h3>
          <p>{quote}</p>
          <button onClick={() =>
            setQuote(quotes[Math.floor(Math.random() * quotes.length)])
          }>
            New Quote
          </button>
        </div>
      </div>
    </>
  );
}
