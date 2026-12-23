import type { Student } from "../types";
import Avatar from "./Avatar";
import Badge from "./Badge";
import Card from "./Card";

function ProfileCard({ student }: { student: Student }) {
  return (
    <Card>
      <Avatar text={student.name} />

      <h2 className="mt-3 text-center text-xl font-bold">
        {student.name}
      </h2>

      <p className="text-center text-gray-500">
        {student.role ?? "MCA Student"}
      </p>

      <h3 className="mt-4 font-semibold">
        Skills:
      </h3>

      <div className="mt-2 flex flex-wrap gap-2">
        {student.skills?.map((skill) => (
          <Badge key={skill} text={skill} />
        ))}
      </div>
    </Card>
  );
}

export default ProfileCard;