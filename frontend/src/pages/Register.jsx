import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api";
import "../styles.css";

export default function Register() {
  const nav = useNavigate();
  const [form, setForm] = useState({ name: "", dob: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState({ type: "", text: "" });

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setMsg({ type: "", text: "" });

    if (!form.name || !form.dob || !form.email || !form.password) {
      setMsg({ type: "error", text: "All fields are required." });
      return;
    }

    try {
      setLoading(true);
      // Call backend
      const data = await api("/auth/register", { method: "POST", body: form });

      // ✅ Change: After register, go to login instead of dashboard
      setMsg({ type: "ok", text: "Registration successful! Please log in." });
      setTimeout(() => nav("/login"), 1200);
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
        <h1>Create your account</h1>
        <p className="desc">Fill your details. We’ll keep them safe.</p>

        {msg.text && <div className={msg.type === "error" ? "error" : "ok"}>{msg.text}</div>}

        <form onSubmit={onSubmit}>
          <div className="field">
            <label htmlFor="name">Full name</label>
            <input id="name" name="name" placeholder="e.g. John Doe" value={form.name} onChange={onChange} />
          </div>

          <div className="field">
            <label htmlFor="dob">Date of birth</label>
            <input id="dob" name="dob" type="date" value={form.dob} onChange={onChange} />
          </div>

          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" placeholder="you@example.com" value={form.email} onChange={onChange} />
          </div>

          <div className="field">
            <label htmlFor="password">Password</label>
            <input id="password" name="password" type="password" placeholder="••••••••" value={form.password} onChange={onChange} />
          </div>

          <button disabled={loading}>{loading ? "Creating..." : "Create account"}</button>
        </form>

        <div className="helper">
          Already have an account?{" "}
          <Link className="link" to="/login">Sign in</Link>
        </div>
      </div>
    </div>
  );
}
