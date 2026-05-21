import React, { useEffect, useState } from "react";

function Report() {
  const [data, setData] = useState([]);

  const getReport = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/report");
      const result = await res.json();
      setData(result);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getReport();
  }, []);

  return (
    <div className="p-6 bg-green-50 min-h-screen">

      <h1 className="text-3xl font-bold text-green-700 text-center mb-6">
        Daily Industry Report
      </h1>

      <div className="bg-white p-6 rounded-xl shadow">

        <table className="w-full border-collapse">

          <thead>
            <tr className="bg-green-200">
              <th className="p-2">Production ID</th>
              <th className="p-2">Employee Name</th>
              <th className="p-2">Phone</th>
              <th className="p-2">Product</th>
              <th className="p-2">Price</th>
              <th className="p-2">Date</th>
            </tr>
          </thead>

          <tbody>
            {data.map((item, index) => (
              <tr key={index} className="text-center border-b">

                <td className="p-2">{item.productionid}</td>
                <td className="p-2">{item.employeename}</td>
                <td className="p-2">{item.phone}</td>
                <td className="p-2">{item.productname}</td>
                <td className="p-2">{item.price}</td>
                <td className="p-2">{item.productdate}</td>

              </tr>
            ))}
          </tbody>

        </table>

      </div>
    </div>
  );
}

export default Report;