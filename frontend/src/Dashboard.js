import { useState } from "react";
import Products from "./Products";
import Production from "./Production";
import Home from "./Home";
import Employee from "./Employee";
import Report from "./Report";
import Logout from "./Logout";

function Dashboard({ showpage }) {
  const [p, setpage] = useState("Home");

  const btnStyle = (name) =>
    `px-4 py-2 rounded-lg font-semibold transition duration-300 ${
      p === name
        ? "bg-green-700 text-white"
        : "bg-white text-green-700 hover:bg-green-100"
    }`;

  return (
    <div className="min-h-screen bg-green-50">

      {/* TOP NAVBAR */}
      <div className="sticky top-0 bg-green-200 shadow-md px-6 py-4 flex items-center justify-between">

        {/* LEFT (empty or logo) */}
        <div className="text-green-800 font-bold">
          Industry System
        </div>

        {/* CENTER MENU */}
        <div className="flex gap-3">
          <button onClick={() => setpage("Home")} className={btnStyle("Home")}>
            Home
          </button>

          <button
            onClick={() => setpage("Production")}
            className={btnStyle("Production")}
          >
            Production
          </button>

          <button
            onClick={() => setpage("Products")}
            className={btnStyle("Products")}
          >
            Products
          </button>

          <button
            onClick={() => setpage("Employee")}
            className={btnStyle("Employee")}
          >
            Employee
          </button>

          <button
            onClick={() => setpage("Report")}
            className={btnStyle("Report")}
          >
            Report
          </button>
        </div>

        {/* RIGHT */}
        <div>
          <Logout showpage={showpage} />
        </div>

      </div>

      {/* CONTENT */}
      <div className="p-6">
        <div className="bg-white p-6 rounded-2xl shadow-md min-h-[80vh]">

          {p === "Home" && <Home />}
          {p === "Production" && <Production />}
          {p === "Products" && <Products />}
          {p === "Employee" && <Employee />}
          {p === "Report" && <Report />}

        </div>
      </div>

    </div>
  );
}

export default Dashboard;