import React, { useState } from "react";
import Login_form from "./Login_form";
import Dashboard from "./Dashboard";
import Create_account from "./Create_account";

function App() {
  const [page, showpage] = useState("Login_form");

  return (
    <div>
      {/* Navigation Menu */}
      {page !== "Dashboard" && (
        <div className="flex gap-4 bg-blue-300 p-4">
          <button
            onClick={() => showpage("Login_form")}
            className="bg-white px-4 py-2 rounded-lg"
          >
            Login
          </button>

          <button
            onClick={() => showpage("create_account")}
            className="bg-white px-4 py-2 rounded-lg"
          >
            Create Account
          </button>
        </div>
      )}

      {/* Pages */}
      {page === "Login_form" && (
        <Login_form showpage={showpage} />
      )}

      {page === "create_account" && (
        <Create_account showpage={showpage} />
      )}

      {page === "Dashboard" && (
        <Dashboard showpage={showpage} />
      )}
    </div>
  );
}

export default App;