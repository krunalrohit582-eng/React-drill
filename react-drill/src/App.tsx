import { useState } from "react";
import type { Student } from "./types";
import ProfileCard from "./Components/ProfileCard";
import IdCard from "./Components/IdCard";
import LikeButton from "./Components/LikeButton";
import Counter from "./Components/Counter";
import NameSwapper from "./Components/NameSwapper";
import EventPlayground from "./Components/EventPlayground";
import FaqCard from "./Components/FaqCard";
import Card from "./Components/Card";
import StudentDashboard from "./Components/StudentDashboard";

// Student Data
const students: Student[] = [
  {
    id: "s1",
    name: "Krunal Rohit",
    rollNumber: "MCA-001",
    validTill: 2026,
    role: "MCA Student",
    skills: ["React", "TypeScript"],
  },
  {
    id: "s2",
    name: "Rohit Verma",
    rollNumber: "MCA-002",
    validTill: 2026,
    skills: ["HTML", "CSS"],
  },
  {
    id: "s3",
    name: "Sara Ali",
    rollNumber: "MCA-003",
    validTill: 2026,
    skills: ["JavaScript", "React"],
  },
  {
    id: "s4",
    name: "Dev Patel",
    rollNumber: "MCA-004",
    validTill: 2026,
    skills: ["TypeScript", "Git"],
  },
  {
    id: "s5",
    name: "Meera Nair",
    rollNumber: "MCA-005",
    validTill: 2026,
    skills: ["CSS", "Tailwind CSS"],
  },
  {
    id: "s6",
    name: "Jay Shah",
    rollNumber: "MCA-006",
    validTill: 2026,
    skills: ["HTML", "JavaScript"],
  },
];

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [tasks, setTasks] = useState<string[]>([]);
  const [task, setTask] = useState("");
  const [level, setLevel] = useState(0);
  function handleAddTask() {
  if (task.trim() === "") return;

  setTasks((previousTasks) => [
    ...previousTasks,
    task.trim(),
  ]);

  setTask("");
}
const barColor =
  level >= 80
    ? "bg-green-500"
    : level >= 40
    ? "bg-yellow-500"
    : "bg-red-500";
  return (
    <div className="min-h-screen bg-slate-100 p-4 text-slate-800 md:p-8">

      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <header className="mb-8 rounded-xl bg-blue-950 p-6 text-white">

          <h1 className="text-3xl font-bold">
            React Drill
          </h1>

          <p className="mt-2 text-blue-200">
            Welcome, Krunal Rohit
          </p>
          <nav className="mt-4 flex flex-wrap gap-4">
  <a href="#events">Event Playground</a>

  <a href="#dashboard">Student Dashboard</a>

  <a href="#state">State Management</a>
  <a href="#idcards">ID Cards</a>
  <a href="#profiles">Profiles</a>
</nav>

          

        </header>

        {/* Section 1: Event Playground */}

        <section id="events" className="mb-10">

          <h2 className="mb-4 text-2xl font-bold">
            Event Playground
          </h2>

          <div className="grid gap-6 md:grid-cols-2">

            <EventPlayground />

            <Counter />

            <div className="md:col-span-2">
              <FaqCard />
            </div>

          </div>

        </section>
                {/* Student Dashboard Section */}

<Card>
  {isLoggedIn ? (
    <div>
      <h2>Welcome back, student!</h2>

      <button
        className="mt-4 rounded bg-red-500 px-4 py-2 text-white"
        onClick={() => setIsLoggedIn(false)}
      >
        Log out
      </button>
    </div>
  ) : (
    <div>
      <h2>Student Login</h2>

      <button
        className="mt-4 rounded bg-blue-500 px-4 py-2 text-white"
        onClick={() => setIsLoggedIn(true)}
      >
        Log in
      </button>
    </div>
  )}
</Card>
{/* Empty Task List */}

<Card>

  <h2 className="mb-4 text-xl font-bold">
    My Tasks
  </h2>

  <input
    type="text"
    value={task}
    onChange={(event) => setTask(event.target.value)}
    placeholder="Enter Task"
    className="rounded border p-2"
  />

  <button
    onClick={handleAddTask}
    className="ml-2 rounded bg-blue-500 px-4 py-2 text-white"
  >
    Add Task
  </button>

  {/* Boolean condition prevents rendering a stray 0 */}

  {tasks.length === 0 && (
    <p className="mt-4 text-gray-500">
      No tasks yet - add one
    </p>
  )}

  {tasks.length > 0 && (
    <ul className="mt-4">

      {tasks.map((item, index) => (
        <li key={index} className="mb-2 rounded bg-gray-100 p-2">
          {item}
        </li>
      ))}

    </ul>
  )}

</Card>
{/* Progress Bar */}

<Card>

  <h2 className="mb-4 text-xl font-bold">
    Progress: {level}%
  </h2>

  <div className="h-4 w-full overflow-hidden rounded-full bg-gray-200">

    <div
      className={`h-4 rounded-full ${barColor}`}
      style={{ width: `${level}%` }}
    />

  </div>

  <button
    onClick={() => setLevel((l) => Math.min(100, l + 10))}
    className="mt-4 rounded bg-blue-500 px-4 py-2 text-white"
  >
    Add 10
  </button>

</Card>

  {/* <StudentDashboard /> */}



        {/* Section 2: State Management */}

        

        <section id="state" className="mb-10">

          <h2 className="mb-4 text-2xl font-bold">
            State Management
          </h2>

          <div className="grid gap-6 md:grid-cols-2">

            <Card>
              <h3 className="mb-4 text-xl font-bold">
                Like Button
              </h3>

              <LikeButton />
            </Card>

            <Card>
              <h3 className="mb-4 text-xl font-bold">
                Name Swapper
              </h3>

              <NameSwapper />
            </Card>

          </div>

        </section>


        {/* Section 3: College ID Card Gallery */}

        <section id="idcards" className="mb-10">

          <h2 className="text-2xl font-bold">
            College ID Card Gallery
          </h2>

          <p className="mt-2 text-gray-500">
            {students.length} students enrolled
          </p>

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {students.map((student) => (
              <IdCard
                key={student.id}
                student={student}
              />
            ))}

          </div>

        </section>

        {/* Section 4: Student Profile Cards */}

        <section id="profiles">

          <h2 className="mb-4 text-2xl font-bold">
            Student Profile Cards
          </h2>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {students.map((student) => (
              <ProfileCard
                key={student.id}
                student={student}
              />
            ))}

          </div>

        </section>

        {/* Footer */}

        <footer className="mt-10 border-t border-gray-300 py-6 text-center text-gray-500">

          React Drill | Developed by Krunal Rohit

        </footer>

      </div>
    </div>
  );
}

export default App;