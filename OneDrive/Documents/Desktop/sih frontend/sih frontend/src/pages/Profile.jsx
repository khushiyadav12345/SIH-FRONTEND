import { useEffect, useState } from "react";
import api, { errMsg } from "../api.js";
import Alert from "../components/Alert.jsx";

// Fields tumhare Profile schema ke hisaab se badal lena
const FIELDS = [
  ["full_name", "Full name"],
  ["phone", "Phone"],
  ["organization", "Organization"],
  ["bio", "About you"],
];

export default function Profile() {
  const [form, setForm] = useState({ full_name: "", phone: "", organization: "", bio: "" });
  const [msg, setMsg] = useState({ kind: "", text: "" });

  useEffect(() => {
    api.get("/profiles/me").then((r) => setForm((f) => ({ ...f, ...r.data }))).catch(() => {});
  }, []);

  const save = async (e) => {
    e.preventDefault();
    try {
      await api.put("/profiles/me", form);
      setMsg({ kind: "success", text: "Profile saved." });
    } catch (err) {
      setMsg({ kind: "danger", text: errMsg(err) });
    }
  };

  return (
    <div className="col-md-6">
      <h1 className="h3 mb-3">My profile</h1>
      <form className="panel" onSubmit={save}>
        <Alert kind={msg.kind}>{msg.text}</Alert>
        {FIELDS.map(([key, label]) => (
          <div className="mb-3" key={key}>
            <label className="form-label" htmlFor={key}>{label}</label>
            <input id={key} className="form-control" value={form[key] ?? ""} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
          </div>
        ))}
        <button className="btn btn-primary">Save profile</button>
      </form>
    </div>
  );
}
