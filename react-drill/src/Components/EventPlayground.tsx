
import { useState } from "react";
import Card from "./Card";

// NEW: Guard Clause Component
function Dashboard({ isLoggedIn }: { isLoggedIn: boolean }) {
  if (!isLoggedIn)
    return <p className="text-slate-400">Please log in</p>;

  return <p>Welcome back, Student!</p>;
}

function EventPlayground() {
  const [lastClick, setLastClick] = useState("");

  // NEW: States
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [tasks, setTasks] = useState<string[]>([]);
  const [level, setLevel] = useState(0);

  // NEW: Computed Value before return
  const barColor =
    level >= 80
      ? "bg-green-500"
      : level >= 40
      ? "bg-yellow-500"
      : "bg-red-500";

  return (
    <>
      {/* Your Original Code */}
      <Card>
        <h2 className="text-xl font-bold">
          Event Object
        </h2>

        <p className="mt-2 text-gray-500">
          Click the button and check the console.
        </p>

        <button
          className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-white"
          onClick={(event) => {
            console.log(event.type, event.clientX);

            setLastClick(
              `${event.type} ${event.clientX}`
            );
          }}
        >
          Click Me
        </button>

        <p className="mt-4 rounded bg-gray-100 p-3">
          Last Event: {lastClick || "No click yet"}
        </p>
      </Card>

      {/* NEW: Login Section */}
      <Card>
        <h2 className="text-xl font-bold">
          Login Dashboard
        </h2>

        <Dashboard isLoggedIn={isLoggedIn} />

        <button
          className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-white"
          onClick={() => setIsLoggedIn((prev) => !prev)}
        >
          {isLoggedIn ? "Log out" : "Log in"}
        </button>
      </Card>

      {/* NEW: Task List Section */}
      <Card>
        <h2 className="text-xl font-bold">
          Task List
        </h2>

        {/* tasks.length && <p>list</p> renders a stray 0
            when empty, so use tasks.length === 0 && instead. */}

        {tasks.length === 0 && (
          <p className="text-slate-400">
            No tasks available
          </p>
        )}

        {tasks.length > 0 && (
          <ul>
            {tasks.map((task, index) => (
              <li key={index}>{task}</li>
            ))}
          </ul>
        )}

        <button
          className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-white"
          onClick={() =>
            setTasks((prev) => [
              ...prev,
              `Task ${prev.length + 1}`,
            ])
          }
        >
          Add Task
        </button>

        <button
          className="ml-2 rounded-lg bg-red-500 px-4 py-2 text-white"
          onClick={() => setTasks([])}
        >
          Clear Tasks
        </button>
      </Card>

      {/* NEW: Progress Bar Section */}
      <Card>
        <h2 className="text-xl font-bold">
          Progress: {level}%
        </h2>

        <div className="mt-4 h-4 w-full rounded-full bg-gray-200">
          <div
            className={`${barColor} h-4 rounded-full transition-all`}
            style={{ width: `${level}%` }}
          />
        </div>

        <button
          className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-white"
          onClick={() =>
            setLevel((prev) => Math.min(prev + 10, 100))
          }
        >
          Increase Level +10
        </button>
      </Card>
    </>
  );
}

export default EventPlayground;
