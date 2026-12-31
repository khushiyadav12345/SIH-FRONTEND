import { useEffect, useState } from "react";
import api, { errMsg } from "../api.js";
import Alert from "../components/Alert.jsx";

const blankQ = () => ({ question: "", options: ["", "", "", ""], answer: 0 });

export default function Trainer() {
  const [courses, setCourses] = useState([]);
  const [msg, setMsg] = useState({ kind: "", text: "" });
  const say = (kind, text) => setMsg({ kind, text });

  const [course, setCourse] = useState({ title: "", description: "" });
  const [mat, setMat] = useState({ course_id: "", title: "", file: null });
  const [test, setTest] = useState({ course_id: "", title: "", deadline: "", questions: [blankQ()] });

  const load = () => api.get("/courses").then((r) => setCourses(r.data)).catch(() => {});
  useEffect(() => { load(); }, []);

  const createCourse = async (e) => {
    e.preventDefault();
    try {
      await api.post("/courses", course);
      say("success", "Course created.");
      setCourse({ title: "", description: "" });
      load();
    } catch (err) { say("danger", errMsg(err)); }
  };

  const upload = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append("course_id", mat.course_id);
    fd.append("title", mat.title);
    fd.append("file", mat.file);
    try {
      await api.post("/library", fd);
      say("success", "Material uploaded.");
      setMat({ course_id: "", title: "", file: null });
      e.target.reset();
    } catch (err) { say("danger", errMsg(err)); }
  };

  const setQ = (i, patch) => setTest({ ...test, questions: test.questions.map((q, k) => (k === i ? { ...q, ...patch } : q)) });
  const setOpt = (i, j, v) => setQ(i, { options: test.questions[i].options.map((o, k) => (k === j ? v : o)) });

  const createTest = async (e) => {
    e.preventDefault();
    try {
      await api.post("/assessments", {
        ...test,
        course_id: Number(test.course_id),
        deadline: new Date(test.deadline).toISOString(),
      });
      say("success", "Test created.");
      setTest({ course_id: "", title: "", deadline: "", questions: [blankQ()] });
    } catch (err) { say("danger", errMsg(err)); }
  };

  const courseSelect = (value, onChange) => (
    <select className="form-select mb-3" required value={value} onChange={onChange} aria-label="Course">
      <option value="">Select course</option>
      {courses.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
    </select>
  );

  return (
    <>
      <h1 className="h3 mb-3">Trainer panel</h1>
      <Alert kind={msg.kind}>{msg.text}</Alert>
      <div className="row g-3">
        <div className="col-lg-6">
          <form className="panel mb-3" onSubmit={createCourse}>
            <h2 className="h5">New course</h2>
            <input className="form-control mb-3" placeholder="Title" required value={course.title} onChange={(e) => setCourse({ ...course, title: e.target.value })} />
            <textarea className="form-control mb-3" placeholder="Description" rows={3} value={course.description} onChange={(e) => setCourse({ ...course, description: e.target.value })} />
            <button className="btn btn-primary">Create course</button>
          </form>
          <form className="panel" onSubmit={upload}>
            <h2 className="h5">Upload material</h2>
            {courseSelect(mat.course_id, (e) => setMat({ ...mat, course_id: e.target.value }))}
            <input className="form-control mb-3" placeholder="Title" required value={mat.title} onChange={(e) => setMat({ ...mat, title: e.target.value })} />
            <input type="file" className="form-control mb-3" required onChange={(e) => setMat({ ...mat, file: e.target.files[0] })} />
            <button className="btn btn-primary">Upload</button>
          </form>
        </div>
        <div className="col-lg-6">
          <form className="panel" onSubmit={createTest}>
            <h2 className="h5">New test</h2>
            {courseSelect(test.course_id, (e) => setTest({ ...test, course_id: e.target.value }))}
            <input className="form-control mb-3" placeholder="Test title" required value={test.title} onChange={(e) => setTest({ ...test, title: e.target.value })} />
            <label className="form-label small" htmlFor="dl">Deadline</label>
            <input id="dl" type="datetime-local" className="form-control mb-3" required value={test.deadline} onChange={(e) => setTest({ ...test, deadline: e.target.value })} />
            {test.questions.map((q, i) => (
              <div className="border rounded p-3 mb-3" key={i}>
                <input className="form-control mb-2" placeholder={`Question ${i + 1}`} required value={q.question} onChange={(e) => setQ(i, { question: e.target.value })} />
                {q.options.map((o, j) => (
                  <div className="input-group mb-2" key={j}>
                    <div className="input-group-text">
                      <input className="form-check-input mt-0" type="radio" name={`ans${i}`} checked={q.answer === j} onChange={() => setQ(i, { answer: j })} aria-label={`Option ${j + 1} is correct`} />
                    </div>
                    <input className="form-control" placeholder={`Option ${j + 1}`} required value={o} onChange={(e) => setOpt(i, j, e.target.value)} />
                  </div>
                ))}
                <div className="form-text">Select the radio next to the correct option.</div>
                {test.questions.length > 1 && (
                  <button type="button" className="btn btn-link btn-sm text-danger p-0 mt-1" onClick={() => setTest({ ...test, questions: test.questions.filter((_, k) => k !== i) })}>Remove question</button>
                )}
              </div>
            ))}
            <div className="d-flex gap-2">
              <button type="button" className="btn btn-outline-primary" onClick={() => setTest({ ...test, questions: [...test.questions, blankQ()] })}>Add question</button>
              <button className="btn btn-primary">Create test</button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
