import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api, { errMsg } from "../api.js";
import Alert from "../components/Alert.jsx";

export default function MyCourses() {
  const [courses, setCourses] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/courses/my").then((r) => setCourses(r.data)).catch((e) => setError(errMsg(e)));
  }, []);

  return (
    <>
      <h1 className="h3 mb-3">My courses</h1>
      <Alert>{error}</Alert>
      {courses.length === 0 && !error && (
        <p className="text-muted">You have not enrolled in any course. <Link to="/courses">Browse courses</Link></p>
      )}
      <div className="panel">
        {courses.map((c) => (
          <div className="list-row d-flex justify-content-between align-items-center" key={c.id}>
            <div><strong>{c.title}</strong><div className="text-muted small">{c.description}</div></div>
            <Link className="btn btn-outline-primary btn-sm" to={`/courses/${c.id}`}>Open</Link>
          </div>
        ))}
      </div>
    </>
  );
}
