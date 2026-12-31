import { useEffect, useState } from "react";
import api, { errMsg } from "../api.js";
import Alert from "../components/Alert.jsx";

export default function Announcements() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/announcements").then((r) => setItems(r.data)).catch((e) => setError(errMsg(e)));
  }, []);

  return (
    <>
      <h1 className="h3 mb-3">Announcements</h1>
      <Alert>{error}</Alert>
      {items.length === 0 && !error && <p className="text-muted">No announcements right now.</p>}
      {items.map((a) => (
        <div className="panel mb-3" key={a.id}>
          <h2 className="h5">{a.title}</h2>
          <p className="mb-0">{a.message ?? a.content ?? a.body}</p>
        </div>
      ))}
    </>
  );
}
