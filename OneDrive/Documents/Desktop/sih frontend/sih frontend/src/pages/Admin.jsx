import { useEffect, useState } from "react";
import api, { errMsg } from "../api.js";
import Alert from "../components/Alert.jsx";

export default function Admin() {
  const [pending, setPending] = useState([]);
  const [ann, setAnn] = useState({ title: "", message: "" });
  const [msg, setMsg] = useState({ kind: "", text: "" });

  const load = () => api.get("/users/pending").then((r) => setPending(r.data)).catch((e) => setMsg({ kind: "danger", text: errMsg(e) }));
  useEffect(() => { load(); }, []);

  const approve = async (id) => {
    try {
      await api.put(`/users/${id}/approve`);
      setMsg({ kind: "success", text: "User approved." });
      load();
    } catch (e) { setMsg({ kind: "danger", text: errMsg(e) }); }
  };

  const post = async (e) => {
    e.preventDefault();
    try {
      await api.post("/announcements", ann);
      setMsg({ kind: "success", text: "Announcement posted." });
      setAnn({ title: "", message: "" });
    } catch (err) { setMsg({ kind: "danger", text: errMsg(err) }); }
  };

  return (
    <>
      <h1 className="h3 mb-3">Admin panel</h1>
      <Alert kind={msg.kind}>{msg.text}</Alert>
      <div className="row g-3">
        <div className="col-lg-6">
          <div className="panel">
            <h2 className="h5">Pending approvals</h2>
            {pending.length === 0 && <p className="text-muted mb-0">No users are waiting.</p>}
            {pending.map((u) => (
              <div className="list-row d-flex justify-content-between align-items-center" key={u.id}>
                <div>{u.email} <span className="badge text-bg-secondary">{u.role}</span></div>
                <button className="btn btn-primary btn-sm" onClick={() => approve(u.id)}>Approve</button>
              </div>
            ))}
          </div>
        </div>
        <div className="col-lg-6">
          <form className="panel" onSubmit={post}>
            <h2 className="h5">New announcement</h2>
            <input className="form-control mb-3" placeholder="Title" required value={ann.title} onChange={(e) => setAnn({ ...ann, title: e.target.value })} />
            <textarea className="form-control mb-3" rows={4} placeholder="Message" required value={ann.message} onChange={(e) => setAnn({ ...ann, message: e.target.value })} />
            <button className="btn btn-primary">Post announcement</button>
          </form>
        </div>
      </div>
    </>
  );
}
