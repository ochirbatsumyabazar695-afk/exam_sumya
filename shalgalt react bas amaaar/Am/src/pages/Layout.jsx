import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const roleLabel = {
  teacher: "Багш",
  student: "Сурагч",
  admin: "Админ",
};

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const onLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div>
          <p className="eyebrow">LMS систем</p>
          <h1>Сургалтын удирдлага</h1>
          <span className="role-pill">{roleLabel[user.role]}</span>
        </div>

        <nav className="nav-list">
          <NavLink to="/dashboard">Самбар</NavLink>
          <NavLink to="/courses">Хичээл</NavLink>
          <NavLink to="/grades">Дүн</NavLink>
          {user.role === "admin" && <NavLink to="/admin/users">Хэрэглэгч</NavLink>}
          <NavLink to="/profile">Профайл</NavLink>
        </nav>

        <button className="ghost-button" type="button" onClick={onLogout}>
          Гарах
        </button>
      </aside>

      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}
