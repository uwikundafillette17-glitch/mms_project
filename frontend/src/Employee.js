import React, { useState, useEffect } from "react";

function Employee() {
  const [employeeid, setEmployeeId] = useState("");
  const [employeename, setEmployeeName] = useState("");
  const [phone, setPhone] = useState("");
  const [salary, setSalary] = useState("");

  const [employees, setEmployees] = useState([]);
  const [editing, setEditing] = useState(false);

  // =========================
  // CREATE EMPLOYEE
  // =========================
  const saveEmployee = async (e) => {
    e.preventDefault();

    if (editing) {
      await fetch(`http://localhost:5000/api/employee/${employeeid}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          employeename,
          phone,
          salary,
        }),
      });

      alert("Employee Updated Successfully!");
      setEditing(false);
    } else {
      await fetch("http://localhost:5000/api/employee", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          employeename,
          phone,
          salary,
        }),
      });

      alert("Employee Saved Successfully!");
    }

    clearForm();
    fetchEmployees();
  };

  // =========================
  // READ EMPLOYEES
  // =========================
  const fetchEmployees = async () => {
    const res = await fetch("http://localhost:5000/api/employee");
    const data = await res.json();
    setEmployees(data);
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // =========================
  // DELETE EMPLOYEE
  // =========================
  const deleteEmployee = async (id) => {
    await fetch(`http://localhost:5000/api/employee/${id}`, {
      method: "DELETE",
    });

    alert("Employee Deleted!");
    fetchEmployees();
  };

  // =========================
  // EDIT EMPLOYEE (fill form)
  // =========================
  const editEmployee = (emp) => {
    setEmployeeId(emp.id);
    setEmployeeName(emp.employeename);
    setPhone(emp.phone);
    setSalary(emp.salary);
    setEditing(true);
  };

  // =========================
  // CLEAR FORM
  // =========================
  const clearForm = () => {
    setEmployeeId("");
    setEmployeeName("");
    setPhone("");
    setSalary("");
  };

  return (
    <div className="min-h-screen bg-green-50 p-6 flex flex-col items-center">

      {/* FORM */}
      <form
        onSubmit={saveEmployee}
        className="bg-white p-8 rounded-2xl shadow-2xl w-[380px] border-t-4 border-green-600 mb-8"
      >
        <h2 className="text-2xl font-bold text-center text-green-700 mb-6">
          Employee 
        </h2>

        <input
          type="number"
          value={employeeid}
          onChange={(e) => setEmployeeId(e.target.value)}
          placeholder="Employee ID"
          className="w-full border p-3 mb-3 rounded"
        />

        <input
          type="text"
          value={employeename}
          onChange={(e) => setEmployeeName(e.target.value)}
          placeholder="Employee Name"
          className="w-full border p-3 mb-3 rounded"
        />

        <input
          type="text"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Phone"
          className="w-full border p-3 mb-3 rounded"
        />

        <input
          type="number"
          value={salary}
          onChange={(e) => setSalary(e.target.value)}
          placeholder="Salary"
          className="w-full border p-3 mb-4 rounded"
        />

        <button
          type="submit"
          className="w-full bg-green-600 text-white py-3 rounded font-bold"
        >
          {editing ? "Update Employee" : "Save Employee"}
        </button>
      </form>

      {/* TABLE */}
      <div className="w-full max-w-4xl bg-white p-4 rounded shadow">
        <h2 className="text-xl font-bold mb-4">Employee List</h2>

        <table className="w-full border">
          <thead>
            <tr className="bg-green-200">
              <th>ID</th>
              <th>Name</th>
              <th>Phone</th>
              <th>Salary</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id} className="text-center border-t">
                <td>{emp.id}</td>
                <td>{emp.employeename}</td>
                <td>{emp.phone}</td>
                <td>{emp.salary}</td>

                <td className="space-x-2">
                  <button
                    onClick={() => editEmployee(emp)}
                    className="bg-blue-500 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteEmployee(emp.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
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

export default Employee;