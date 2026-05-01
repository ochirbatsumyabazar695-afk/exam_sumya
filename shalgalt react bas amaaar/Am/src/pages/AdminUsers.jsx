import { useMemo, useState } from "react";
import { useFetch } from "../hooks/useFetch";
import { api } from "../services/api";

export default function AdminUsers() {
  const { data: users, reload } = useFetch(api.getUsers);
  const [search, setSearch] = useState("");

  const filteredUsers = useMemo(() => {
    const value = search.toLowerCase();
    return users.filter(
      (user) =>
        user.name.toLowerCase().includes(value) ||
        user.email.toLowerCase().includes(value) ||
        user.role.toLowerCase().includes(value),
    );
  }, [search, users]);

  const updateRole = async (id, role) => {
    await api.updateUser(id, { role });
    reload();
  };

  const toggleActive = async (user) => {
    await api.updateUser(user.id, { active: !user.active });
    reload();
  };

  const removeUser = async (id) => {
    await api.deleteUser(id);
    reload();
  };

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <p className="eyebrow">Admin only</p>
          <h2>Хэрэглэгчийн удирдлага</h2>
        </div>
        <input
          placeholder="Нэр, имэйл, role хайх..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      <div className="panel">
        <div className="list">
          {filteredUsers.map((person) => (
            <div className="list-row" key={person.id}>
              <span>{person.name}</span>
              <span>{person.email}</span>
              <select value={person.role} onChange={(event) => updateRole(person.id, event.target.value)}>
                <option value="student">Сурагч</option>
                <option value="teacher">Багш</option>
                <option value="admin">Админ</option>
              </select>
              <button className="ghost-button" type="button" onClick={() => toggleActive(person)}>
                {person.active ? "Идэвхгүй болгох" : "Идэвхжүүлэх"}
              </button>
              <button className="danger-button" type="button" onClick={() => removeUser(person.id)}>
                Устгах
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
