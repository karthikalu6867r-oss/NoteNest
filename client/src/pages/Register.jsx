import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { BookOpen, ArrowRight, User, Mail, Lock } from "lucide-react";
import "../App.css";

export default function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (event) => {
    event.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const response = await axios.post(
        "https://notenest-api-new.onrender.com/api/auth/register",
        { name, email, password }
      );

      navigate("/login", {
        state: { successMessage: response.data.message },
      });
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Could not create account. Please try again."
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
        <h1>Create your account</h1>
        <p>Start organizing your study materials.</p>

        {message && <p className="auth-message">{message}</p>}

        <form className="auth-form" onSubmit={handleRegister}>
          <label>Full name</label>
          <div className="auth-input">
            <User />
            <input
              type="text"
              placeholder="Your full name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
          </div>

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
              placeholder="Create a password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              minLength={6}
              required
            />
          </div>

          <button
            type="submit"
            className="button button-dark auth-submit"
            disabled={loading}
          >
            {loading ? "Creating account..." : "Create account"}
            <ArrowRight />
          </button>
        </form>

        <p className="auth-switch">
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </div>
    </div>
  );
}