import React, { useState } from "react";

function Create_account({ showpage }) {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const h = async (e) => {

    e.preventDefault();

    try {

      const response = await fetch(
        "http://localhost:5000/api/create_account",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            username,
            password,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {

        alert(data.message);

        // Subira kuri Login
        showpage("Login_form");

      } else {

        alert(data.message);

      }

    } catch (error) {

      console.log(error);

      alert("Server Error");

    }

  };

  return (

    <div className="min-h-screen flex items-center justify-center bg-green-100">

      <form
        onSubmit={h}
        className="bg-white p-8 rounded-2xl shadow-2xl w-[350px]"
      >

        <h2 className="text-3xl font-bold text-center text-green-700 mb-6">
          Create Account
        </h2>

        <label className="block text-green-700 font-semibold mb-2">
          UserName
        </label>

        <input
          type="text"
          required
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="UserName"
          className="w-full border-2 border-green-400 rounded-lg p-3 outline-none focus:border-green-700 mb-5"
        />

        <label className="block text-green-700 font-semibold mb-2">
          Password
        </label>

        <input
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          className="w-full border-2 border-green-400 rounded-lg p-3 outline-none focus:border-green-700 mb-6"
        />

        <button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg"
        >
          Create
        </button>

      </form>

    </div>

  );
}

export default Create_account;