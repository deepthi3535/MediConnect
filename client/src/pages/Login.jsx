import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Carousel from "../components/Carousel";

function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!role) {
      setError("Please select a role to continue.");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password, role }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data?.message || "Invalid credentials. Please try again.");
        return;
      }

      if (!data.token || !data.role) {
        setError("Authentication response is invalid. Please try again.");
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role);
      localStorage.setItem("username", username);
      if (data.email) {
        localStorage.setItem("email", data.email);
      }

      if (data.role === "Admin") navigate("/admin");
      else if (data.role === "Doctor") navigate("/doctor");
      else if (data.role === "Nurse") navigate("/nurse");
      else if (data.role === "Billing") navigate("/billing-dashboard");
      else {
        setError("Your role is not recognized in this application.");
      }
    } catch (err) {
      // Network or server error
      setError("Unable to reach the server. Please check your connection.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="public-navbar">
        <button
          type="button"
          className="public-brand"
          onClick={() => navigate("/")}
        >
          MediConnect
        </button>
      </div>

      <div className="login-wrapper">
        <div className="carousel-section">
          <Carousel />
        </div>

        <div className="login-section">
          <div className="login-card">
            <h2 className="login-title">MediConnect</h2>
            <p className="login-subtitle">
              Sign in with your staff credentials to access your hospital
              dashboard.
            </p>

            {error && <p className="login-error">{error}</p>}

            <form className="login-form" onSubmit={handleLogin}>
              <label className="login-label">
                Username
                <input
                  placeholder="Enter your username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </label>

              <label className="login-label">
                Password
                <input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </label>

              <label className="login-label">
                Role
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  required
                >
                  <option value="">Select role</option>
                  <option>Admin</option>
                  <option>Doctor</option>
                  <option>Nurse</option>
                  <option>Billing</option>
                </select>
              </label>

              <button type="submit" disabled={loading}>
                {loading ? "Signing in..." : "Login"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;
