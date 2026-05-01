import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="auth-page">
      <section className="auth-card">
        <p className="eyebrow">404</p>
        <h1>Хуудас олдсонгүй</h1>
        <Link className="primary-button" to="/dashboard">Буцах</Link>
      </section>
    </main>
  );
}
