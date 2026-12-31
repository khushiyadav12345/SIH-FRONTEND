import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api, { errMsg } from "../api.js";
import { useAuth } from "../auth.jsx";
import Alert from "../components/Alert.jsx";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const { login } = useAuth();
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError(""); setBusy(true);
    try {
      // Agar tumhara login form-data (OAuth2) leta hai, yahan URLSearchParams use karna
      const { data } = await api.post("/users/login", form);
      login(data.access_token);
      nav("/courses");
    } catch (err) {
      setError(errMsg(err));
    } finally {
      setBusy(false);
    }
  };

  return (
  <div className="auth-wrap">
    <aside className="auth-hero">
      <h1>Learn, train and grow with Capacity Connect</h1>
      <p>Courses, study material and tests for trainees and trainers, all in one place.</p>
      <ul>
        <li>Enroll in courses from expert trainers</li>
        <li>Download material and take timed tests</li>
        <li>Get your score as soon as you submit</li>
      </ul>
    </aside>
    <section className="auth-form">
      <h2 className="mb-1">Welcome back</h2>
      <p className="text-muted mb-4">Sign in to continue.</p>
      <form className="panel" onSubmit={submit}>
        <Alert>{error}</Alert>
        <label className="form-label" htmlFor="email">Email</label>
        <input id="email" type="email" className="form-control mb-3" required value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <label className="form-label" htmlFor="password">Password</label>
        <input id="password" type="password" className="form-control mb-3" required value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <button className="btn btn-primary w-100" disabled={busy}>{busy ? "Signing in..." : "Sign in"}</button>
      </form>
      <p className="mt-3 small mb-0">New here? <Link to="/register">Create an account</Link></p>
    </section>
  </div>
);
}

