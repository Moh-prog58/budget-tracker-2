import React, { useState, useEffect } from "react";
import CategoryForm from "./components/CategoryForm";
import ExpenseForm from "./components/ExpenseForm";
import CategoryList from "./components/CategoryList";
import Signup from "./components/Signup";
import Login from "./components/Login";
import "./App.css";

function App() {
  const [categories, setCategories] = useState([]);
  const [user, setUser] = useState(null);
  const [showSignup, setShowSignup] = useState(false);
  const [showAbout, setShowAbout] = useState(false);

  useEffect(() => {
    if (user) {
      fetch("http://localhost:3001/categories")
        .then((res) => res.json())
        .then((data) => setCategories(data))
        .catch((err) => console.error("Error fetching categories:", err));
    }
  }, [user]);

  const addCategory = (newCategory) => {
    fetch("http://localhost:3001/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...newCategory, expenses: [], spent: 0 }),
    })
      .then((res) => res.json())
      .then((data) => setCategories((prev) => [...prev, data]))
      .catch((err) => console.error("Error adding category:", err));
  };

  const addExpense = (catId, expense) => {
    const category = categories.find((c) => String(c.id) === String(catId));
    if (!category) return console.error("Category not found:", catId);

    const newExpense = {
      id: Date.now(),
      name: expense.name,
      amount: parseFloat(expense.amount),
      date: new Date().toLocaleString(),
    };

    const updatedExpenses = [...(category.expenses || []), newExpense];
    const updatedSpent = updatedExpenses.reduce((sum, e) => sum + e.amount, 0);

    const updatedCategory = {
      ...category,
      spent: updatedSpent,
      expenses: updatedExpenses,
    };

    fetch(`http://localhost:3001/categories/${category.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedCategory),
    })
      .then((res) => res.json())
      .then((data) =>
        setCategories((prev) =>
          prev.map((c) => (c.id === category.id ? data : c))
        )
      )
      .catch((err) => console.error("Error adding expense:", err));
  };

  const deleteCategory = (id) => {
    fetch(`http://localhost:3001/categories/${id}`, { method: "DELETE" })
      .then(() => setCategories((prev) => prev.filter((c) => c.id !== id)))
      .catch((err) => console.error("Error deleting category:", err));
  };

  const deleteExpense = (catId, expId) => {
    const category = categories.find((c) => String(c.id) === String(catId));
    if (!category) return console.error("Category not found:", catId);

    const updatedExpenses = (category.expenses || []).filter(
      (e) => e.id !== expId
    );
    const updatedSpent = updatedExpenses.reduce((sum, e) => sum + e.amount, 0);

    const updatedCategory = {
      ...category,
      spent: updatedSpent,
      expenses: updatedExpenses,
    };

    fetch(`http://localhost:3001/categories/${category.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedCategory),
    })
      .then((res) => res.json())
      .then((data) =>
        setCategories((prev) =>
          prev.map((c) => (c.id === category.id ? data : c))
        )
      )
      .catch((err) => console.error("Error deleting expense:", err));
  };

  if (!user) {
    return (
      <div className="auth-wrapper">
        <div className="auth-header-global">
          <h1>Budget Tracker</h1>
          <button className="about-btn" onClick={() => setShowAbout(true)}>
            About
          </button>
        </div>

        <div className="auth-card">
          {showSignup ? <Signup onSignup={setUser} /> : <Login onLogin={setUser} />}
          <button
            className="toggle-auth-btn"
            onClick={() => setShowSignup(!showSignup)}
          >
            {showSignup ? "Already have an account? Login" : "Create account"}
          </button>
        </div>

        {showAbout && (
          <div className="about-modal">
            <div className="about-content">
              <h2>About Budget Tracker</h2>
              <p>
                Budget Tracker helps you manage your expenses by creating categories,
                tracking spending, and visualizing your finances easily.
              </p>
              <button onClick={() => setShowAbout(false)}>Close</button>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="container">
      <div className="header">
        <h1>Welcome, {user.username}</h1>
        <button className="logout-btn" onClick={() => setUser(null)}>
          Logout
        </button>
      </div>

      <div className="content">
        <div className="left-panel">
          <CategoryForm addCategory={addCategory} />
          <ExpenseForm categories={categories} addExpense={addExpense} />
        </div>
        <div className="right-panel">
          <CategoryList
            categories={categories}
            deleteCategory={deleteCategory}
            deleteExpense={deleteExpense}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
