import React, { useState } from "react";

function ExpenseForm({ categories, addExpense }) {
  const [formData, setFormData] = useState({
    categoryId: "",
    name: "",
    amount: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.categoryId || !formData.name || !formData.amount) return;

    addExpense(formData.categoryId, {
      name: formData.name,
      amount: parseFloat(formData.amount),
    });

    setFormData({ categoryId: "", name: "", amount: "" });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Add Expense</h3>
      <select
        value={formData.categoryId}
        onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
      >
        <option value="">Select category</option>
        {categories.map((cat) => (
          <option key={cat.id} value={cat.id}>
            {cat.name}
          </option>
        ))}
      </select>
      <input
        type="text"
        placeholder="Expense name"
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
      />
      <input
        type="number"
        placeholder="Amount"
        value={formData.amount}
        onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
      />
      <button type="submit">Add Expense</button>
    </form>
  );
}

export default ExpenseForm;
