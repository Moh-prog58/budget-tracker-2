import React from "react";

function CategoryList({ categories, deleteCategory, deleteExpense }) {
  return (
    <div>
      <h2>Categories</h2>

      {categories.map((category) => {
        const totalSpent = category.spent || 0;
        const remaining = (category.limit || 0) - totalSpent;

        return (
          <div key={category.id} className="category-card">
            <div className="category-header">
              <h3>{category.name}</h3>
              <button
                className="delete-btn"
                onClick={() => deleteCategory(category.id)}
              >
                Delete
              </button>
            </div>

            <p>Budget: {category.limit}</p>
            <p>Spent: {totalSpent}</p>
            <p>Remaining: {remaining}</p>

            {totalSpent > category.limit && (
              <p className="warning">⚠️ Over Budget!</p>
            )}

            <div className="expenses">
              <h4>Expenses</h4>
              <ul>
                {(category.expenses || []).map((expense) => (
                  <li key={expense.id}>
                    • {expense.name} – {expense.amount}{" "}
                    <small>({expense.date || "-"})</small>
                    <button
                      className="delete-expense-btn"
                      onClick={() => deleteExpense(category.id, expense.id)}
                      title="Delete Expense"
                    >
                      ✕
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default CategoryList;
