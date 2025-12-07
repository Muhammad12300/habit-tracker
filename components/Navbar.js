import Link from "next/link";

export default function Navbar() {
  return (
    <nav style={{
      padding: "15px",
      background: "#6c5ce7",
      color: "white",
      display: "flex",
      justifyContent: "space-around"
    }}>
      <Link href="/" style={{ color: "white" }}>Dashboard</Link>
      <Link href="/habits" style={{ color: "white" }}>Habits</Link>
      <Link href="/statistics" style={{ color: "white" }}>Statistics</Link>
    </nav>
  );
}
