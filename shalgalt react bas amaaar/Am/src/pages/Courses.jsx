import { useCallback, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useCourses } from "../hooks/useCourses";

const emptyCourse = {
  title: "",
  description: "",
  category: "Frontend",
  status: "active",
};

export default function Courses() {
  const { user } = useAuth();
  const searchRef = useRef(null);
  const [filters, setFilters] = useState({ search: "", category: "all", status: "all" });
  const [form, setForm] = useState(emptyCourse);
  const [editingId, setEditingId] = useState(null);
  const { courses, categories, loading, error, createCourse, updateCourse, deleteCourse } =
    useCourses(filters);

  const canManage = user.role === "teacher";

  const onSubmit = useCallback(
    async (event) => {
      event.preventDefault();
      const payload = {
        ...form,
        teacherId: user.id,
        enrolledStudentIds: form.enrolledStudentIds ?? [],
      };

      if (editingId) {
        await updateCourse(editingId, payload);
      } else {
        await createCourse(payload);
      }

      setForm(emptyCourse);
      setEditingId(null);
    },
    [createCourse, editingId, form, updateCourse, user.id],
  );

  const startEdit = (course) => {
    setEditingId(course.id);
    setForm({
      title: course.title,
      description: course.description,
      category: course.category,
      status: course.status,
      enrolledStudentIds: course.enrolledStudentIds ?? [],
    });
  };

  const enroll = async (course) => {
    const ids = course.enrolledStudentIds ?? [];
    if (ids.map(String).includes(String(user.id))) return;
    await updateCourse(course.id, { enrolledStudentIds: [...ids, user.id] });
  };

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <p className="eyebrow">CRUD + хайлт</p>
          <h2>Хичээлийн удирдлага</h2>
        </div>
        <button className="ghost-button" type="button" onClick={() => searchRef.current?.focus()}>
          Хайлт фокус
        </button>
      </div>

      <div className="toolbar">
        <input
          ref={searchRef}
          placeholder="Хичээл хайх..."
          value={filters.search}
          onChange={(event) => setFilters({ ...filters, search: event.target.value })}
        />
        <select
          value={filters.category}
          onChange={(event) => setFilters({ ...filters, category: event.target.value })}
        >
          <option value="all">Бүх ангилал</option>
          {categories.map((category) => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>
        <select
          value={filters.status}
          onChange={(event) => setFilters({ ...filters, status: event.target.value })}
        >
          <option value="all">Бүх төлөв</option>
          <option value="active">Идэвхтэй</option>
          <option value="draft">Ноорог</option>
        </select>
      </div>

      {canManage && (
        <form className="panel form-grid" onSubmit={onSubmit}>
          <input
            placeholder="Хичээлийн нэр"
            value={form.title}
            onChange={(event) => setForm({ ...form, title: event.target.value })}
            required
          />
          <input
            placeholder="Ангилал"
            value={form.category}
            onChange={(event) => setForm({ ...form, category: event.target.value })}
            required
          />
          <select
            value={form.status}
            onChange={(event) => setForm({ ...form, status: event.target.value })}
          >
            <option value="active">Идэвхтэй</option>
            <option value="draft">Ноорог</option>
          </select>
          <textarea
            placeholder="Тайлбар"
            value={form.description}
            onChange={(event) => setForm({ ...form, description: event.target.value })}
            required
          />
          <button className="primary-button" type="submit">
            {editingId ? "Засах" : "Үүсгэх"}
          </button>
          {editingId && (
            <button className="ghost-button" type="button" onClick={() => setEditingId(null)}>
              Болих
            </button>
          )}
        </form>
      )}

      {loading && <p>Уншиж байна...</p>}
      {error && <p className="error-text">{error}</p>}

      <div className="card-grid">
        {courses.map((course) => {
          const enrolled = (course.enrolledStudentIds ?? []).map(String).includes(String(user.id));
          return (
            <article className="course-card" key={course.id}>
              <div>
                <span className="role-pill">{course.category}</span>
                <h3>{course.title}</h3>
                <p>{course.description}</p>
              </div>
              <div className="card-actions">
                <Link className="ghost-button" to={`/courses/${course.id}`}>Дэлгэрэнгүй</Link>
                <Link className="ghost-button" to={`/courses/${course.id}/assignments`}>Даалгавар</Link>
                {user.role === "student" && (
                  <button className="primary-button" type="button" onClick={() => enroll(course)}>
                    {enrolled ? "Бүртгэлтэй" : "Бүртгүүлэх"}
                  </button>
                )}
                {canManage && String(course.teacherId) === String(user.id) && (
                  <>
                    <button className="ghost-button" type="button" onClick={() => startEdit(course)}>
                      Засах
                    </button>
                    <button className="danger-button" type="button" onClick={() => deleteCourse(course.id)}>
                      Устгах
                    </button>
                  </>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
