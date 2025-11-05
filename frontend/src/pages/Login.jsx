import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api, setAuth } from "../api";
import "../styles.css";

/**
 * Login Page
 * - Handles user login via backend API.
 * - On success, stores token + user in localStorage.
 */
export default function Login() {
  const nav = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState({ type: "", text: "" });

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setMsg({ type: "", text: "" });

    if (!form.email || !form.password) {
      setMsg({ type: "error", text: "Email and password are required." });
      return;
    }

    try {
      setLoading(true);
      const data = await api("/auth/login", { method: "POST", body: form });
      setAuth({ token: data.token, user: data.user });
      setMsg({ type: "ok", text: "Login successful! Redirecting..." });
      setTimeout(() => nav("/dashboard"), 800);
    } catch (err) {
      setMsg({ type: "error", text: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <div className="brand">Auth • Machine Test</div>
        <h1>Welcome back</h1>
        <p className="desc">Enter your email and password to continue.</p>

        {msg.text && <div className={msg.type === "error" ? "error" : "ok"}>{msg.text}</div>}

        <form onSubmit={onSubmit}>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={onChange}
            />
          </div>

          <div className="field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="••••••••"
              value={form.password}
              onChange={onChange}
            />
          </div>

          <button disabled={loading}>{loading ? "Signing in..." : "Sign in"}</button>
        </form>

        <div className="helper">
          New here?{" "}
          <Link className="link" to="/register">
            Create an account
          </Link>
        </div>
      </div>
    </div>
  );
}
