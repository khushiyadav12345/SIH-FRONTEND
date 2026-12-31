import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api, { errMsg } from "../api.js";
import Alert from "../components/Alert.jsx";

export default function TakeTest() {
  const { id } = useParams();
  const [test, setTest] = useState(null);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get(`/assessments/${id}`).then((r) => setTest(r.data)).catch((e) => setError(errMsg(e)));
  }, [id]);

  const submit = async () => {
    setError("");
    const list = test.questions.map((_, i) => (answers[i] === undefined ? null : answers[i]));
    try {
      const { data } = await api.post(`/assessments/${id}/attempt`, { answers: list });
      setResult(data);
    } catch (e) {
      setError(errMsg(e)); // e.g. already attempted / deadline passed
    }
  };

  if (!test) return <Alert>{error}</Alert>;
  if (result)
    return (
      <div className="panel col-md-6">
        <h1 className="h4">Test submitted</h1>
        <p className="mb-0">Score: <strong>{result.score ?? JSON.stringify(result)}</strong>{result.total ? ` / ${result.total}` : ""}</p>
      </div>
    );

  return (
    <>
      <h1 className="h3">{test.title}</h1>
      {test.deadline && <p className="text-muted">Deadline: {new Date(test.deadline).toLocaleString()}. You get one attempt.</p>}
      <Alert>{error}</Alert>
      {test.questions.map((q, i) => (
        <div className="panel mb-3" key={i}>
          <p className="fw-bold">{i + 1}. {q.question}</p>
          {q.options.map((opt, j) => (
            <div className="form-check" key={j}>
              <input className="form-check-input" type="radio" name={`q${i}`} id={`q${i}o${j}`}
                checked={answers[i] === j} onChange={() => setAnswers({ ...answers, [i]: j })} />
              <label className="form-check-label" htmlFor={`q${i}o${j}`}>{opt}</label>
            </div>
          ))}
        </div>
      ))}
      <button className="btn btn-primary" onClick={submit}>Submit test</button>
    </>
  );
}
