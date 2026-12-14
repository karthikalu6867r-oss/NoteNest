import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { BookOpen, ArrowRight, Mail, Lock } from "lucide-react";
import "../App.css";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState(
    location.state?.successMessage || ""
  );
  const [loading, setLoading] = useState(false);

  const handleLogin = async (event) => {
    event.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const response = await axios.post(
        "https://notenest-api-new.onrender.com/api/auth/login",
        { email, password }
      );

      localStorage.setItem("notenest_token", response.data.token);
      localStorage.setItem(
        "notenest_user",
        JSON.stringify(response.data.user)
      );

      navigate("/dashboard", {
        state: { successMessage: response.data.message },
      });
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <Link to="/" className="brand auth-brand">
        <BookOpen />
        <span>NoteNest</span>
      </Link>

      <div className="auth-card">
        <h1>Welcome back</h1>
        <p>Log in to continue learning.</p>

        {message && <p className="auth-message">{message}</p>}

        <form className="auth-form" onSubmit={handleLogin}>
          <label>Email address</label>
          <div className="auth-input">
            <Mail />
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <label>Password</label>
          <div className="auth-input">
            <Lock />
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="button button-dark auth-submit"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Log in"}
            <ArrowRight />
          </button>
        </form>

        <p className="auth-switch">
          New to NoteNest? <Link to="/register">Create an account</Link>
        </p>
      </div>
    </div>
  );
}