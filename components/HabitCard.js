export default function HabitCard({ habit, onComplete }) {
  return (
    <div className="card">
      <h3>{habit}</h3>
      <button onClick={() => onComplete(habit)}>Mark Completed</button>
    </div>
  );
}
