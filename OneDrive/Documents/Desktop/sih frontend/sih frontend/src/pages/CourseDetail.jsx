import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api, { errMsg } from "../api.js";
import { useAuth } from "../auth.jsx";
import Alert from "../components/Alert.jsx";

export default function CourseDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const [library, setLibrary] = useState([]);
  const [tests, setTests] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get(`/courses/${id}/library`).then((r) => setLibrary(r.data)).catch((e) => setError(errMsg(e)));
    api.get(`/courses/${id}/assessments`).then((r) => setTests(r.data)).catch(() => {});
  }, [id]);

  // Token header chahiye, isliye blob se download karte hain
  const download = async (item) => {
    try {
      const r = await api.get(`/library/${item.id}/download`, { responseType: "blob" });
      const url = URL.createObjectURL(r.data);
      const a = document.createElement("a");
      a.href = url;
      a.download = item.file_name || item.title;
      a.click();
      URL.revokeObjectURL(url);
    } catch (e) {
      setError(errMsg(e));
    }
  };

  return (
    <>
      <Link to="/courses" className="small">&larr; Back to courses</Link>
      <h1 className="h3 my-3">Course #{id}</h1>
      <Alert>{error}</Alert>
      <div className="row g-3">
        <div className="col-lg-6">
          <div className="panel">
            <h2 className="h5">Study material</h2>
            {library.length === 0 && <p className="text-muted mb-0">No material uploaded yet.</p>}
            {library.map((m) => (
              <div className="list-row d-flex justify-content-between align-items-center" key={m.id}>
                <span>{m.title}</span>
                <button className="btn btn-outline-primary btn-sm" onClick={() => download(m)}>Download</button>
              </div>
            ))}
          </div>
        </div>
        <div className="col-lg-6">
          <div className="panel">
            <h2 className="h5">Tests</h2>
            {tests.length === 0 && <p className="text-muted mb-0">No tests for this course yet.</p>}
            {tests.map((t) => (
              <div className="list-row d-flex justify-content-between align-items-center" key={t.id}>
                <div>
                  <div>{t.title}</div>
                  {t.deadline && <div className="text-muted small">Deadline: {new Date(t.deadline).toLocaleString()}</div>}
                </div>
                {user.role === "trainee" && <Link className="btn btn-primary btn-sm" to={`/tests/${t.id}`}>Take test</Link>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
