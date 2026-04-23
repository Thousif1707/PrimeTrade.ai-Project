import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");

    try {
      // 🔹 FastAPI expects FormData
      const formData = new FormData();
      formData.append("username", email);
      formData.append("password", password);

      const response = await fetch(
        "http://127.0.0.1:8000/api/users/token",
        {
          method: "POST",
          body: formData,
        }
      );

      if (response.ok) {
        const data = await response.json();

        // 🔹 Save token
        localStorage.setItem("token", data.access_token);

        // 🔥 IMPORTANT FIX (update navbar instantly)
        window.dispatchEvent(new Event("storage"));

        alert("Login successful!");
        navigate("/");
      } else {
        const err = await response.json();
        setError(err.detail || "Login failed");
      }
    } catch (err) {
      console.error("Login error:", err);
      setError("Network error. Please check backend.");
    }
  };

  return (
    <div className="content-section py-3 px-4 mb-4">
      <h2 className="mb-4">Login</h2>

      <form onSubmit={handleLogin}>
        
        {/* Email */}
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        {/* Password */}
        <div className="mb-3">
          <label className="form-label">Password</label>
          <input
            type="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {/* Error */}
        {error && <div className="text-danger mb-2">{error}</div>}

        <button className="btn btn-primary">Login</button>
      </form>

      <div className="mt-3">
        <p className="mb-0">
          Don't have an account? <Link to="/register">Register here</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;