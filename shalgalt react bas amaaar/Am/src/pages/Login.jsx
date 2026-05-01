import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function Login() {
  const { login, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const emailRef = useRef(null);
  const [form, setForm] = useState({ email: "teacher@gmail.com", password: "1234" });
  const [error, setError] = useState("");

  useEffect(() => {
    emailRef.current?.focus();
  }, []);

  useEffect(() => {
    if (user) navigate("/dashboard", { replace: true });
  }, [user, navigate]);

  const onSubmit = async (event) => {
    event.preventDefault();
    setError("");
    try {
      await login(form.email, form.password);
      navigate(location.state?.from?.pathname ?? "/dashboard", { replace: true });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-card">
        <p className="eyebrow">Role-based auth</p>
        <h1>Нэвтрэх</h1>
        <p className="muted">teacher@gmail.com / student@gmail.com / admin@gmail.com, нууц үг 1234</p>

        <form className="form-stack" onSubmit={onSubmit}>
          <label>
            Имэйл
            <input
              ref={emailRef}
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

          {error && <p className="error-text">{error}</p>}
          <button className="primary-button" type="submit">Нэвтрэх</button>
        </form>

        <p className="muted">
          Бүртгэлгүй юу? <Link to="/register">Шинэ хэрэглэгч үүсгэх</Link>
        </p>
      </section>
    </main>
  );
}
