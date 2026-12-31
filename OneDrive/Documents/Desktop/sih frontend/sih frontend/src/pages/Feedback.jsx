import { useState } from "react";
import api, { errMsg } from "../api.js";
import Alert from "../components/Alert.jsx";

// NOTE: Backend mein abhi POST /feedback nahi hai. Wo add hone tak 404 aayega.
export default function Feedback() {
  const [form, setForm] = useState({ rating: 5, message: "" });
  const [msg, setMsg] = useState({ kind: "", text: "" });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/feedback", { ...form, rating: Number(form.rating) });
      setMsg({ kind: "success", text: "Thanks, your feedback was sent." });
      setForm({ rating: 5, message: "" });
    } catch (err) {
      setMsg({ kind: "danger", text: errMsg(err) });
    }
  };

  return (
    <div className="col-md-6">
      <h1 className="h3 mb-3">Feedback</h1>
      <form className="panel" onSubmit={submit}>
        <Alert kind={msg.kind}>{msg.text}</Alert>
        <label className="form-label" htmlFor="rating">Rating</label>
        <select id="rating" className="form-select mb-3" value={form.rating} onChange={(e) => setForm({ ...form, rating: e.target.value })}>
          {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} / 5</option>)}
        </select>
        <label className="form-label" htmlFor="fb">Your message</label>
        <textarea id="fb" className="form-control mb-3" rows={4} required value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })} />
        <button className="btn btn-primary">Send feedback</button>
      </form>
    </div>
  );
}
