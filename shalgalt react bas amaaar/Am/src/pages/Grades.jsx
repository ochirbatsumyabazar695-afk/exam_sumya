import { useMemo, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { useFetch } from "../hooks/useFetch";
import { api } from "../services/api";

export default function Grades() {
  const { user } = useAuth();
  const { data: grades, reload } = useFetch(api.getGrades);
  const { data: users } = useFetch(api.getUsers);
  const { data: courses } = useFetch(api.getCourses);
  const [studentSearch, setStudentSearch] = useState("");
  const [form, setForm] = useState({ courseId: "", studentId: "", score: "", feedback: "" });

  const visibleGrades = useMemo(() => {
    const searchable = studentSearch.toLowerCase();
    return grades.filter((grade) => {
      const student = users.find((person) => String(person.id) === String(grade.studentId));
      const course = courses.find((item) => String(item.id) === String(grade.courseId));
      const canSee =
        user.role === "admin" ||
        String(grade.studentId) === String(user.id) ||
        (user.role === "teacher" && String(course?.teacherId) === String(user.id));
      const matchesSearch = !searchable || student?.name.toLowerCase().includes(searchable);
      return canSee && matchesSearch;
    });
  }, [courses, grades, studentSearch, user, users]);

  const teacherCourses = courses.filter((course) => String(course.teacherId) === String(user.id));
  const students = users.filter((person) => person.role === "student" && person.active);

  const saveGrade = async (event) => {
    event.preventDefault();
    const existing = grades.find(
      (grade) =>
        String(grade.courseId) === String(form.courseId) &&
        String(grade.studentId) === String(form.studentId),
    );
    const payload = {
      courseId: form.courseId,
      studentId: form.studentId,
      score: Number(form.score),
      feedback: form.feedback,
      teacherId: user.id,
    };

    if (existing) await api.updateGrade(existing.id, payload);
    else await api.createGrade(payload);
    setForm({ courseId: "", studentId: "", score: "", feedback: "" });
    reload();
  };

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <p className="eyebrow">Gradebook</p>
          <h2>Дүнгийн бүртгэл</h2>
        </div>
        {(user.role === "teacher" || user.role === "admin") && (
          <input
            placeholder="Сурагчаар хайх..."
            value={studentSearch}
            onChange={(event) => setStudentSearch(event.target.value)}
          />
        )}
      </div>

      {user.role === "teacher" && (
        <form className="panel form-grid" onSubmit={saveGrade}>
          <select
            value={form.courseId}
            onChange={(event) => setForm({ ...form, courseId: event.target.value })}
            required
          >
            <option value="">Хичээл сонгох</option>
            {teacherCourses.map((course) => (
              <option key={course.id} value={course.id}>{course.title}</option>
            ))}
          </select>
          <select
            value={form.studentId}
            onChange={(event) => setForm({ ...form, studentId: event.target.value })}
            required
          >
            <option value="">Сурагч сонгох</option>
            {students.map((student) => (
              <option key={student.id} value={student.id}>{student.name}</option>
            ))}
          </select>
          <input
            type="number"
            min="0"
            max="100"
            placeholder="Оноо"
            value={form.score}
            onChange={(event) => setForm({ ...form, score: event.target.value })}
            required
          />
          <input
            placeholder="Тайлбар"
            value={form.feedback}
            onChange={(event) => setForm({ ...form, feedback: event.target.value })}
          />
          <button className="primary-button" type="submit">Дүн хадгалах</button>
        </form>
      )}

      <div className="panel">
        <div className="list">
          {visibleGrades.map((grade) => {
            const student = users.find((person) => String(person.id) === String(grade.studentId));
            const course = courses.find((item) => String(item.id) === String(grade.courseId));
            return (
              <div className="list-row" key={grade.id}>
                <span>{student?.name}</span>
                <span>{course?.title}</span>
                <strong>{grade.score}</strong>
                <span>{grade.feedback}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
