import { useState } from "react";
import Card from "./Card";

function EventPlayground() {
  const [lastClick, setLastClick] = useState("");

  return (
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
  );
}

export default EventPlayground;