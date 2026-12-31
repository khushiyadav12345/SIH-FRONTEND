import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api, { errMsg } from "../api.js";
import { useAuth } from "../auth.jsx";
import Alert from "../components/Alert.jsx";

export default function Courses() {
  const { user } = useAuth();
  const [courses, setCourses] = useState([]);
  const [msg, setMsg] = useState({ kind: "", text: "" });

  useEffect(() => {
    api.get("/courses").then((r) => setCourses(r.data)).catch((e) => setMsg({ kind: "danger", text: errMsg(e) }));
  }, []);

  const enroll = async (id) => {
    try {
      await api.post(`/courses/${id}/enroll`);
      setMsg({ kind: "success", text: "You are enrolled." });
    } catch (e) {
      setMsg({ kind: "danger", text: errMsg(e) });
    }
  };

  return (
    <>
      <h1 className="h3 mb-3">Courses</h1>
      <Alert kind={msg.kind}>{msg.text}</Alert>
      {courses.length === 0 && <p className="text-muted">No courses yet. Trainers can add one from the Trainer panel.</p>}
      <div className="row g-3">
        {courses.map((c) => (
          <div className="col-md-6 col-lg-4" key={c.id}>
            <div className="panel h-100 d-flex flex-column">
              <h2 className="h5">{c.title}</h2>
              <p className="text-muted flex-grow-1">{c.description}</p>
              <div className="d-flex gap-2">
                <Link className="btn btn-outline-primary btn-sm" to={`/courses/${c.id}`}>Open</Link>
                {user.role === "trainee" && <button className="btn btn-primary btn-sm" onClick={() => enroll(c.id)}>Enroll</button>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
