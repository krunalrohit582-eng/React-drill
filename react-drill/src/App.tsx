import type { Student } from "./types";
import ProfileCard from "./componets/ProfileCard";
import IdCard from "./componets/IdCard";


   
const students: Student[] = [
  {
    id: "s1",
    name: "Krunal Rohit",
    rollNumber: "MCA-001",
    validTill: 2026,
  },
  {
    id: "s2",
    name: "Rohit Verma",
    rollNumber: "MCA-002",
    validTill: 2026,
  },
  {
    id: "s3",
    name: "Sara Ali",
    rollNumber: "MCA-003",
    validTill: 2026,
  },
  {
    id: "s4",
    name: "Dev Patel",
    rollNumber: "MCA-004",
    validTill: 2026,
  },
  {
    id: "s5",
    name: "Meera Nair",
    rollNumber: "MCA-005",
    validTill: 2026,
  },
  {
    id: "s6",
    name: "Jay Shah",
    rollNumber: "MCA-006",
    validTill: 2026,
  },
];

   


function App() {
  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-3xl font-bold text-gray-800">
          College ID Card Gallery
        </h1>

        <p className="mt-2 text-gray-500">
          {students.length} students enrolled
        </p>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {students.map((student) => (
            <IdCard
              key={student.id}
              student={student}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;


