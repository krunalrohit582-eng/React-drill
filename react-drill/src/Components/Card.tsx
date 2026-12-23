import type { ReactNode } from "react";

function Card({ children }: { children: ReactNode }) {
  return (
    <div className="bg-white p-5 rounded-xl shadow-md">
      {children}
    </div>
  );
}

export default Card;