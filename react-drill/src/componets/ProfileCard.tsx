import type { Student } from "../types";

interface ProfileCardProps {
  student: Student;
}

function ProfileCard({ student }: ProfileCardProps) {
  return (
    <div className="bg-white text-black p-5 rounded-lg shadow-md">
      <h2 className="text-xl font-bold">
        {student.name}
      </h2>

      <p>{student.role}</p>

      <h3 className="font-semibold mt-2">Skills:</h3>

      <div className="flex gap-2 flex-wrap">
        {student.skills.map((skill) => (
          <span
            key={skill}
            className="bg-blue-100 text-blue-800 px-3 py-1 rounded"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export default ProfileCard;