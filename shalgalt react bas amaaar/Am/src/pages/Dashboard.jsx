import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useCourses } from "../hooks/useCourses";
import { useFetch } from "../hooks/useFetch";
import { api } from "../services/api";

export default function Dashboard() {
  const { user } = useAuth();
  const { courses } = useCourses();
  const { data: assignments } = useFetch(api.getAssignments);
  const { data: grades } = useFetch(api.getGrades);
  const [clock, setClock] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setClock(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const visibleGrades = useMemo(() => {
    if (user.role === "student") {
      return grades.filter((grade) => String(grade.studentId) === String(user.id));
    }
    if (user.role === "teacher") {
      const teacherCourseIds = courses
        .filter((course) => String(course.teacherId) === String(user.id))
        .map((course) => String(course.id));
      return grades.filter((grade) => teacherCourseIds.includes(String(grade.courseId)));
    }
    return grades;
  }, [courses, grades, user]);

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <p className="eyebrow">{clock.toLocaleTimeString("mn-MN")}</p>
          <h2>Сайн байна уу, {user.name}</h2>
          <p className="muted">Role-д үндэслэсэн route болон өгөгдлийн харагдац ажиллаж байна.</p>
        </div>
        <Link className="primary-button" to="/courses">Хичээл харах</Link>
      </div>

      <div className="stats-grid">
        <article className="stat-card">
          <span>{courses.length}</span>
          <p>Хичээл</p>
        </article>
        <article className="stat-card">
          <span>{assignments.length}</span>
          <p>Даалгавар</p>
        </article>
        <article className="stat-card">
          <span>{visibleGrades.length}</span>
          <p>Дүн</p>
        </article>
      </div>

      <div className="panel">
        <h3>Архитектурын тайлбар</h3>
        <p>
          AuthContext session хадгалж, ProtectedRoute role шалгана. useCourses hook нь
          хичээлийн CRUD state-ийг reducer-ээр удирдаж, page-үүд зөвхөн UI болон form logic-т төвлөрнө.
        </p>
      </div>
    </section>
  );
}
