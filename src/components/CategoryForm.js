import React, { useState } from "react";

function CategoryForm({ addCategory }) {
  const [name, setName] = useState("");
  const [limit, setLimit] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !limit) {
      alert("Please provide both category name and budget limit.");
      return;
    }
    addCategory({
      name,
      limit: parseFloat(limit),
      spent: 0,
      expenses: [],
    });
    setName("");
    setLimit("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Create Category</h2>
      <input
        type="text"
        placeholder="Category Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="number"
        placeholder="Budget Limit"
        value={limit}
        onChange={(e) => setLimit(e.target.value)}
      />
      <button type="submit">Add Category</button>
    </form>
  );
}

export default CategoryForm;
