import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "student",
  });

  const onSubmit = async (event) => {
    event.preventDefault();
    setError("");
    try {
      await register(form);
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-card">
        <p className="eyebrow">JSON Server /users</p>
        <h1>Бүртгүүлэх</h1>

        <form className="form-stack" onSubmit={onSubmit}>
          <label>
            Нэр
            <input
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
              required
            />
          </label>
          <label>
            Имэйл
            <input
              value={form.email}
              onChange={(event) => setForm({ ...form, email: event.target.value })}
              type="email"
              required
            />
          </label>
          <label>
            Нууц үг
            <input
              value={form.password}
              onChange={(event) => setForm({ ...form, password: event.target.value })}
              type="password"
              required
            />
          </label>
          <label>
            Role
            <select
              value={form.role}
              onChange={(event) => setForm({ ...form, role: event.target.value })}
            >
              <option value="student">Сурагч</option>
              <option value="teacher">Багш</option>
            </select>
          </label>

          {error && <p className="error-text">{error}</p>}
          <button className="primary-button" type="submit">Бүртгүүлэх</button>
        </form>

        <p className="muted">
          Бүртгэлтэй юу? <Link to="/login">Нэвтрэх</Link>
        </p>
      </section>
    </main>
  );
}
