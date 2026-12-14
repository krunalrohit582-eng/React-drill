
type Profile = {
  initials: string;
  name: string;
  role: string;
  skills: string[];
};

const profile: Profile = {
  initials: "KR",
  name: "Krunal Rohit",
  role: "MCA Student | Frontend Developer",
  skills: ["HTML", "CSS", "JavaScript", "React"],
};

function App() {
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">

      <div className="w-full max-w-sm bg-white rounded-2xl shadow-xl p-8 text-center">

        {/* Profile Initials */}
        <div className="w-24 h-24 rounded-full bg-blue-600 text-white flex items-center justify-center mx-auto text-3xl font-bold">
          {profile.initials.toUpperCase()}
        </div>

        {/* Student Name */}
        <h1 className="text-2xl font-bold text-gray-800 mt-5">
          {profile.name.toUpperCase()}
        </h1>

        {/* Student Role */}
        <p className="text-gray-500 mt-2">
          {profile.role}
        </p>

        {/* Skills Heading */}
        <h2 className="text-lg font-semibold text-gray-800 mt-6 mb-3">
          My Skills
        </h2>

        {/* Skills List */}
        <div className="flex flex-wrap justify-center gap-2">
          {profile.skills.map((skill) => (
            <span
              key={skill}
              className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium"
            >
              {skill}
            </span>
          ))}
        </div>

        {/* Computed Expression */}
        <p className="text-xs text-gray-400 mt-5">
          Skills: {profile.skills.join(" • ")}
        </p>

      </div>
    </div>
  );
}

export default App;
