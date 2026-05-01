import { useCallback, useState } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useFetch } from "../hooks/useFetch";
import { api } from "../services/api";

export default function Assignments() {
  const { id } = useParams();
  const { user } = useAuth();
  const loadAssignments = useCallback(() => api.getAssignmentsByCourse(id), [id]);
  const { data: assignments, reload } = useFetch(loadAssignments);
  const { data: submissions, reload: reloadSubmissions } = useFetch(api.getSubmissions);
  const [form, setForm] = useState({ title: "", description: "", dueDate: "" });
  const [answers, setAnswers] = useState({});

  const canManage = user.role === "teacher";

  const addAssignment = async (event) => {
    event.preventDefault();
    await api.createAssignment({ ...form, courseId: id });
    setForm({ title: "", description: "", dueDate: "" });
    reload();
  };

  const submitAssignment = async (assignmentId) => {
    const existing = submissions.find(
      (submission) =>
        String(submission.assignmentId) === String(assignmentId) &&
        String(submission.studentId) === String(user.id),
    );
    const payload = {
      assignmentId,
      studentId: user.id,
      answer: answers[assignmentId] ?? "",
      submittedAt: new Date().toISOString(),
      status: "submitted",
    };

    if (existing) await api.updateSubmission(existing.id, payload);
    else await api.createSubmission(payload);
    reloadSubmissions();
  };

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <p className="eyebrow">Course #{id}</p>
          <h2>Даалгавар</h2>
        </div>
      </div>

      {canManage && (
        <form className="panel form-grid" onSubmit={addAssignment}>
          <input
            placeholder="Даалгаврын нэр"
            value={form.title}
            onChange={(event) => setForm({ ...form, title: event.target.value })}
            required
          />
          <input
            type="date"
            value={form.dueDate}
            onChange={(event) => setForm({ ...form, dueDate: event.target.value })}
            required
          />
          <textarea
            placeholder="Тайлбар"
            value={form.description}
            onChange={(event) => setForm({ ...form, description: event.target.value })}
            required
          />
          <button className="primary-button" type="submit">Даалгавар нэмэх</button>
        </form>
      )}

      <div className="card-grid">
        {assignments.map((assignment) => {
          const submitted = submissions.find(
            (submission) =>
              String(submission.assignmentId) === String(assignment.id) &&
              String(submission.studentId) === String(user.id),
          );

          return (
            <article className="course-card" key={assignment.id}>
              <div>
                <span className="role-pill">Дуусах: {assignment.dueDate}</span>
                <h3>{assignment.title}</h3>
                <p>{assignment.description}</p>
              </div>

              {user.role === "student" && (
                <div className="form-stack">
                  <textarea
                    placeholder="Хариултаа бичнэ үү"
                    value={answers[assignment.id] ?? submitted?.answer ?? ""}
                    onChange={(event) =>
                      setAnswers({ ...answers, [assignment.id]: event.target.value })
                    }
                  />
                  <button
                    className="primary-button"
                    type="button"
                    onClick={() => submitAssignment(assignment.id)}
                  >
                    {submitted ? "Илгээснээ шинэчлэх" : "Илгээх"}
                  </button>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
