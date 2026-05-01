import { useCallback, useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useFetch } from "../hooks/useFetch";
import { api } from "../services/api";

export default function CourseDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const loadCourse = useCallback(() => api.getCourse(id), [id]);
  const { data: course, loading, error } = useFetch(loadCourse);
  const { data: users } = useFetch(api.getUsers);

  const enrolledStudents = useMemo(() => {
    if (!course?.enrolledStudentIds) return [];
    return users.filter((person) =>
      course.enrolledStudentIds.map(String).includes(String(person.id)),
    );
  }, [course, users]);

  if (loading) return <section className="page">Уншиж байна...</section>;
  if (error) return <section className="page error-text">{error}</section>;

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <p className="eyebrow">{course.category}</p>
          <h2>{course.title}</h2>
          <p className="muted">{course.description}</p>
        </div>
        <Link className="primary-button" to={`/courses/${id}/assignments`}>Даалгавар</Link>
      </div>

      <div className="panel">
        <h3>Төлөв</h3>
        <p>{course.status === "active" ? "Идэвхтэй" : "Ноорог"}</p>
      </div>

      {(user.role === "teacher" || user.role === "admin") && (
        <div className="panel">
          <h3>Бүртгэлтэй сурагчид</h3>
          {enrolledStudents.length === 0 && <p className="muted">Одоогоор сурагч бүртгэгдээгүй.</p>}
          <div className="list">
            {enrolledStudents.map((student) => (
              <div className="list-row" key={student.id}>
                <span>{student.name}</span>
                <span>{student.email}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
