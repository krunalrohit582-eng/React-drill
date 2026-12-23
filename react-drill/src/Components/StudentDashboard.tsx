import { useState } from "react";
import Card from "./Card";

function StudentDashboard() {

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <Card>

      {isLoggedIn ? (
        <div>
          <h2>Welcome back, student!</h2>

          <button
            className="mt-4 rounded bg-red-500 px-4 py-2 text-white"
            onClick={() => setIsLoggedIn(false)}
          >
            Log out
          </button>
        </div>
      ) : (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            setIsLoggedIn(true);
          }}
        >
          <h2>Student Login</h2>

          <button
            type="submit"
            className="mt-4 rounded bg-blue-500 px-4 py-2 text-white"
          >
            Log in
          </button>
        </form>
      )}

    </Card>
  );
}

export default StudentDashboard;