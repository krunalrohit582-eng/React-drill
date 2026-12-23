import { useState } from "react";
import Card from "./Card";

function FaqCard() {
  const [open1, setOpen1] = useState(false);
  const [open2, setOpen2] = useState(false);
  const [open3, setOpen3] = useState(false);

  return (
    <Card>
      <h2 className="mb-4 text-xl font-bold">
        Frequently Asked Questions
      </h2>

      {/* FAQ 1 */}
      <div className="mb-3 rounded-lg border border-gray-200">
        <button
          className="flex w-full justify-between p-4 text-left"
          onClick={() => setOpen1((o) => !o)}
        >
          What is React?
          <span>{open1 ? "▲" : "▼"}</span>
        </button>

        {open1 && (
          <p className="px-4 pb-4 text-gray-600">
            React is a JavaScript library.
          </p>
        )}
      </div>

      {/* FAQ 2 */}
      <div className="mb-3 rounded-lg border border-gray-200">
        <button
          className="flex w-full justify-between p-4 text-left"
          onClick={() => setOpen2((o) => !o)}
        >
          What is TypeScript?
          <span>{open2 ? "▲" : "▼"}</span>
        </button>

        {open2 && (
          <p className="px-4 pb-4 text-gray-600">
            TypeScript is JavaScript with types.
          </p>
        )}
      </div>

      {/* FAQ 3 */}
      <div className="rounded-lg border border-gray-200">
        <button
          className="flex w-full justify-between p-4 text-left"
          onClick={() => setOpen3((o) => !o)}
        >
          What is useState?
          <span>{open3 ? "▲" : "▼"}</span>
        </button>

        {open3 && (
          <p className="px-4 pb-4 text-gray-600">
            useState is a React Hook for managing state.
          </p>
        )}
      </div>
    </Card>
  );
}

export default FaqCard;