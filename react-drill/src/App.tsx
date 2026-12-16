import type { Student } from "./types";
import ProfileCard from "./componets/ProfileCard";


   const students: Student[] = [
     { id: "s1", name: "Krunal rohit", role: "Frontend Student", skills: ["HTML", "CSS", "JS"] },
     { id: "s2", name: "Karm amin", role: "Frontend Student", skills: ["HTML", "Tailwind"] },
     { id: "s3", name: "Anant parmar", role: "JS Learner", skills: ["JavaScript", "DOM"] },
     { id: "s4", name: "Dev Patel", role: "Frontend Student", skills: ["CSS", "React basics"] },
     { id: "s5", name: "Meera Nair", role: "Designer + Coder", skills: ["Figma", "HTML"] },
     { id: "s6", name: "Ritu patel", role: "Backend Student", skills: ["MySQL", "APIs"] },
     
   ]
   


function App() {
  return (
    <div className="min-h-screen bg-amber-700 p-8 text-slate-100">

      <h1 className="text-3xl font-bold text-center">
        Class of Students
      </h1>

      <div className="mx-auto mt-8 grid max-w-3xl gap-4 sm:grid-cols-2">
        {students.map((student) => (
          <ProfileCard
            key={student.id}
            student={student}
          />
        ))}
      </div>

    </div>
  );
}


export default App;