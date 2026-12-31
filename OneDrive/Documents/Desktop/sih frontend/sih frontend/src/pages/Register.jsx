import { useState } from "react";
import { Link } from "react-router-dom";
import api, { errMsg } from "../api.js";
import Alert from "../components/Alert.jsx";

export default function Register() {
  const [form, setForm] = useState({ email: "", password: "", role: "trainee" });
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await api.post("/users/register", form);
      setDone(true);
    } catch (err) {
      setError(errMsg(err));
    }
  };

  if (done)
    return (
      <div className="col-md-6 mx-auto">
        <Alert kind="success">Account created. An admin needs to approve it before you can sign in.</Alert>
        <Link to="/login" className="btn btn-primary">Go to sign in</Link>
      </div>
    );

  return (
    <div className="row justify-content-center">
      <div className="col-md-5 col-lg-4">
        <h1 className="h3 mb-3">Sign up</h1>
        <form className="panel" onSubmit={submit}>
          <Alert>{error}</Alert>
          <label className="form-label" htmlFor="email">Email</label>
          <input id="email" type="email" className="form-control mb-3" required value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <label className="form-label" htmlFor="password">Password</label>
          <input id="password" type="password" minLength={6} className="form-control mb-3" required value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })} />
          <label className="form-label" htmlFor="role">I am a</label>
          <select id="role" className="form-select mb-3" value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}>
            <option value="trainee">Trainee</option>
            <option value="trainer">Trainer</option>
          </select>
          <button className="btn btn-primary w-100">Create account</button>
        </form>
        <p className="mt-3 small">Already registered? <Link to="/login">Sign in</Link></p>
      </div>
    </div>
  );
}
