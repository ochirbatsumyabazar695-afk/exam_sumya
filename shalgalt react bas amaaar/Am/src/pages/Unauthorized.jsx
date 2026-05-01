import { Link } from "react-router-dom";

export default function Unauthorized() {
  return (
    <main className="auth-page">
      <section className="auth-card">
        <p className="eyebrow">403</p>
        <h1>Энэ role-д зөвшөөрөлгүй</h1>
        <p className="muted">ProtectedRoute role шалгаад энэ хуудас руу чиглүүллээ.</p>
        <Link className="primary-button" to="/dashboard">Самбар руу буцах</Link>
      </section>
    </main>
  );
}
