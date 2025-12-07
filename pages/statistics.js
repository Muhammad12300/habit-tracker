import Navbar from "../components/Navbar";
import { useState } from "react";

export default function Statistics() {
  const [view, setView] = useState("weekly");

  return (
    <>
      <Navbar />
      <div className="container">
        <h1>Statistics</h1>

        <div className="card">
          <h3>View Mode</h3>

          <button onClick={() => setView("weekly")} style={{ marginRight: "10px" }}>
            Weekly
          </button>

          <button onClick={() => setView("monthly")}>
            Monthly
          </button>

          <p style={{ marginTop: "10px" }}>
            Current view: <strong>{view}</strong>
          </p>
        </div>

        <p>(Charts will be added in Phase 2)</p>
      </div>
    </>
  );
}
