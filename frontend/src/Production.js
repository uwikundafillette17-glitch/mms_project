import React, { useState, useEffect } from "react";

function Production() {
  const [id, setId] = useState("");
  const [employeeid, setEmployeeId] = useState("");
  const [productid, setProductId] = useState("");
  const [productdate, setProductDate] = useState("");

  const [productions, setProductions] = useState([]);
  const [editing, setEditing] = useState(false);

  // ================= SAVE / UPDATE =================
  const saveProduction = async (e) => {
    e.preventDefault();

    try {
      let url = "http://localhost:5000/api/production";
      let method = "POST";

      if (editing) {
        url = `http://localhost:5000/api/production/${id}`;
        method = "PUT";
      }

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          employeeid,
          productid,
          productdate,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Error occurred");
        return;
      }

      alert(data.message);

      clearForm();
      setEditing(false);
      fetchProductions();
    } catch (error) {
      console.log(error);
      alert("Server error");
    }
  };

  // ================= READ =================
  const fetchProductions = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/production");
      const data = await res.json();
      setProductions(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProductions();
  }, []);

  // ================= DELETE =================
  const deleteProduction = async (id) => {
    await fetch(`http://localhost:5000/api/production/${id}`, {
      method: "DELETE",
    });

    alert("Deleted successfully!");
    fetchProductions();
  };

  // ================= EDIT =================
  const editProduction = (p) => {
    setId(p.productionid);
    setEmployeeId(p.employeeid);
    setProductId(p.productid);
    setProductDate(p.productdate);
    setEditing(true);
  };

  // ================= CLEAR =================
  const clearForm = () => {
    setId("");
    setEmployeeId("");
    setProductId("");
    setProductDate("");
  };

  return (
    <div className="min-h-screen bg-green-50 p-6 flex flex-col items-center">

      {/* FORM */}
      <form
        onSubmit={saveProduction}
        className="bg-white p-8 rounded-2xl shadow-2xl w-[420px] mb-8"
      >
        <h2 className="text-2xl font-bold text-center mb-6">
          Production 
        </h2>

        <input
          type="number"
          value={employeeid}
          onChange={(e) => setEmployeeId(e.target.value)}
          placeholder="Employee ID"
          className="w-full border p-3 mb-3"
        />

        <input
          type="number"
          value={productid}
          onChange={(e) => setProductId(e.target.value)}
          placeholder="Product ID"
          className="w-full border p-3 mb-3"
        />

        <input
          type="date"
          value={productdate}
          onChange={(e) => setProductDate(e.target.value)}
          className="w-full border p-3 mb-4"
        />

        <button className="w-full bg-green-600 text-white py-3">
          {editing ? "Update" : "Save"}
        </button>
      </form>

      {/* TABLE */}
      <div className="w-full max-w-5xl bg-white p-4 rounded shadow">
        <table className="w-full border">
          <thead>
            <tr className="bg-green-200">
              <th>ID</th>
              <th>Employee</th>
              <th>Product</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {productions.map((p) => (
              <tr key={p.productionid} className="text-center">
                <td>{p.productionid}</td>
                <td>{p.employeeid}</td>
                <td>{p.productid}</td>
                <td>{p.productdate}</td>

                <td>
                  <button onClick={() => editProduction(p)}>Edit</button>
                  <button onClick={() => deleteProduction(p.productionid)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default Production;