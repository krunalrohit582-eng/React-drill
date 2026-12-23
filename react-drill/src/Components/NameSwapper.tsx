import { useState } from "react";

function NameSwapper() {
  const [name, setName] = useState("Krunal");

  return (
    <div>
      <h2 className="text-2xl font-bold">
        {name}
      </h2>

      <button
        onClick={() =>
          setName(name === "Krunal" ? "Dev" : "Krunal")
        }
        className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-lg"
      >
        Change Name
      </button>
    </div>
  );
}

export default NameSwapper;