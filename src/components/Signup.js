import React, { useState } from "react";

function Signup({ onSignup }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSignup = (e) => {
    e.preventDefault();

    if (!username || !password) {
      setError("All fields are required.");
      return;
    }

    fetch("http://localhost:3001/users")
      .then((res) => res.json())
      .then((users) => {
        const exists = users.find((u) => u.username === username);
        if (exists) {
          setError("Username already taken.");
          return;
        }

        const newUser = { username, password };
        fetch("http://localhost:3001/users", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newUser),
        })
          .then((res) => res.json())
          .then((data) => onSignup(data))
          .catch(() => setError("Signup failed. Try again."));
      })
      .catch(() => setError("Server error — check if JSON server is running."));
  };

  return (
    <div className="auth-container">
      <h2>Sign Up</h2>
      <form onSubmit={handleSignup}>
        <input
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">Create Account</button>
      </form>
      {error && <p className="error">{error}</p>}
    </div>
  );
}

export default Signup;
