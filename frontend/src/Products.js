import React, { useState, useEffect } from "react";

function Products() {
  const [id, setId] = useState("");
  const [productname, setProductName] = useState("");
  const [price, setPrice] = useState("");

  const [products, setProducts] = useState([]);
  const [editing, setEditing] = useState(false);

  // ================= CREATE / UPDATE =================
  const saveProduct = async (e) => {
    e.preventDefault();

    try {
      let url = "http://localhost:5000/api/products";
      let method = "POST";

      if (editing) {
        url = `http://localhost:5000/api/products/${id}`;
        method = "PUT";
      }

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          productname,
          price,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Error occurred");
        return;
      }

      alert(editing ? "Product Updated!" : "Product Saved!");

      clearForm();
      setEditing(false);
      fetchProducts();
    } catch (error) {
      console.log(error);
      alert("Server error");
    }
  };

  // ================= READ =================
  const fetchProducts = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/products");
      const data = await res.json();
      setProducts(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // ================= DELETE =================
  const deleteProduct = async (id) => {
    await fetch(`http://localhost:5000/api/products/${id}`, {
      method: "DELETE",
    });

    alert("Deleted successfully!");
    fetchProducts();
  };

  // ================= EDIT =================
  const editProduct = (p) => {
    setId(p.id);
    setProductName(p.productname);
    setPrice(p.price);
    setEditing(true);
  };

  // ================= CLEAR =================
  const clearForm = () => {
    setId("");
    setProductName("");
    setPrice("");
  };

  return (
    <div className="min-h-screen bg-green-50 p-6 flex flex-col items-center">

      {/* FORM */}
      <form
        onSubmit={saveProduct}
        className="bg-white p-8 rounded-2xl shadow-2xl w-[400px] border-t-4 border-green-600 mb-8"
      >
        <h2 className="text-2xl font-bold text-center text-green-700 mb-6">
          Products
        </h2>

        <input
          type="number"
          value={id}
          onChange={(e) => setId(e.target.value)}
          placeholder="Product ID"
          className="w-full border p-3 mb-3 rounded"
        />

        <input
          type="text"
          value={productname}
          onChange={(e) => setProductName(e.target.value)}
          placeholder="Product Name"
          className="w-full border p-3 mb-3 rounded"
        />

        <input
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="Price"
          className="w-full border p-3 mb-4 rounded"
        />

        <button
          type="submit"
          className="w-full bg-green-600 text-white py-3 rounded font-bold"
        >
          {editing ? "Update Product" : "Save Product"}
        </button>
      </form>

      {/* TABLE */}
      <div className="w-full max-w-4xl bg-white p-4 rounded shadow">
        <h2 className="text-xl font-bold mb-4">Products List</h2>

        <table className="w-full border">
          <thead>
            <tr className="bg-green-200">
              <th>ID</th>
              <th>Name</th>
              <th>Price</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="text-center border-t">
                <td>{p.id}</td>
                <td>{p.productname}</td>
                <td>{p.price}</td>

                <td className="space-x-2">
                  <button
                    onClick={() => editProduct(p)}
                    className="bg-blue-500 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteProduct(p.id)}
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

export default Products;