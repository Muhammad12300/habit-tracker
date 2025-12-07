import Navbar from "../components/Navbar";
import AddHabit from "../components/AddHabit";
import HabitCard from "../components/HabitCard";
import { useState } from "react";

export default function Habits() {
  const [habits, setHabits] = useState([]);

  const addHabit = (newHabit) => {
    setHabits([...habits, newHabit]);
  };

  const completeHabit = (habit) => {
    alert(`Nice job! You completed: ${habit}`);
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <h1>Manage Your Habits</h1>

        <AddHabit onAdd={addHabit} />

        {habits.length === 0 ? (
          <p>No habits added yet.</p>
        ) : (
          habits.map((habit, index) => (
            <HabitCard
              key={index}
              habit={habit}
              onComplete={completeHabit}
            />
          ))
        )}
      </div>
    </>
  );
}
