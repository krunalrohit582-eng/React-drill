import { useState } from "react";
import Card from "./Card";

function Counter() {
  const [count, setCount] = useState(0);

  function handleReset() {
    setCount(0);
  }

  return (
    <Card>
      <h2 className="text-xl font-bold">
        Counter
      </h2>

      <h1 className="my-5 text-4xl font-bold">
        {count}
      </h1>

      <div className="flex flex-wrap gap-2">

        <button
          className="rounded bg-blue-600 px-4 py-2 text-white"
          onClick={() => setCount((c) => c + 1)}
        >
          +1
        </button>

        <button
          className="rounded bg-gray-200 px-4 py-2"
          onClick={() =>
            setCount((c) => Math.max(0, c - 1))
          }
        >
          -1
        </button>

        <button
          className="rounded bg-green-600 px-4 py-2 text-white"
          onClick={() => {
            // Each update uses the latest pending state.
            setCount((c) => c + 1);
            setCount((c) => c + 1);
          }}
        >
          Add 2
        </button>

        <button
          className="rounded bg-red-500 px-4 py-2 text-white"
          onClick={handleReset}
        >
          Reset
        </button>

      </div>
    </Card>
  );
}

export default Counter;