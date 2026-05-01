import { useAuth } from "../hooks/useAuth";

export default function Profile() {
  const { user } = useAuth();

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <p className="eyebrow">Session localStorage</p>
          <h2>Профайл</h2>
        </div>
      </div>

      <div className="panel profile-panel">
        <div className="avatar">{user.name.slice(0, 1).toUpperCase()}</div>
        <div>
          <h3>{user.name}</h3>
          <p>{user.email}</p>
          <span className="role-pill">{user.role}</span>
        </div>
      </div>
    </section>
  );
}
