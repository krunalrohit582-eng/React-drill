
import type { Student } from "../types";

function IdCard({ student }: { student: Student }) {
  const initials = student.name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <div className="overflow-hidden rounded-xl bg-white text-gray-800 shadow-lg">

      {/* Header */}
      <div className="bg-blue-700 p-4 text-center text-white">
        <h2 className="font-bold">
          Batch 2026 - React Beginners
        </h2>
        <p className="text-xs">COLLEGE IDENTITY CARD</p>
      </div>

      {/* Student Details */}
      <div className="p-5 text-center">

        {/* Avatar */}
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-blue-100 text-2xl font-bold text-blue-700">
          {initials}
        </div>

        {/* Name */}
        <h2 className="mt-3 text-xl font-bold">
          {student.name}
        </h2>

        {/* Roll Number */}
        <p className="mt-2 text-sm text-gray-500">
          Roll Number: {student.rollNumber}
        </p>

        {/* Class Rep Badge */}
        {student.id === "s1" && (
          <span className="mt-3 inline-block rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700">
            Class Rep
          </span>
        )}

      </div>

      {/* Footer */}
      <div className="bg-gray-100 p-3 text-center">
        <p className="text-sm font-semibold">
          Valid Till: {student.validTill}
        </p>
      </div>

    </div>
  );
}

export default IdCard;
