import React from "react";

function Logout({ showpage }) {

  const logout = async () => {
    try {
      await fetch("http://localhost:5000/api/logout", {
        method: "POST",
        credentials: "include",
      });

      showpage("Login_form");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <button
      onClick={logout}
      className="bg-green-500 hover:bg-green-600 text-white font-semibold px-4 py-2 rounded-lg transition duration-300 shadow-md"
    >
      Logout
    </button>
  );
}

export default Logout;