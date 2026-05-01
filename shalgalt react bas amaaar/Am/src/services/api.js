const BASE_URL = "http://127.0.0.1:3001";

async function request(path, options = {}) {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`API алдаа: ${response.status}`);
  }

  if (response.status === 204) return null;
  return response.json();
}

export const api = {
  login: async (email, password) => {
    const users = await request("/users");
    const normalizedEmail = email.trim().toLowerCase();

    return (
      users.find(
        (user) =>
          user.email.toLowerCase() === normalizedEmail &&
          String(user.password) === String(password) &&
          user.active,
      ) ?? null
    );
  },

  register: async (payload) => {
    const existing = await request(`/users?email=${encodeURIComponent(payload.email)}`);
    if (existing.length) throw new Error("Энэ имэйл аль хэдийн бүртгэлтэй байна.");

    return request("/users", {
      method: "POST",
      body: JSON.stringify({
        name: payload.name,
        email: payload.email,
        password: payload.password,
        role: payload.role,
        active: true,
      }),
    });
  },

  getUsers: () => request("/users"),
  updateUser: (id, payload) =>
    request(`/users/${id}`, { method: "PATCH", body: JSON.stringify(payload) }),
  deleteUser: (id) => request(`/users/${id}`, { method: "DELETE" }),

  getCourses: () => request("/courses"),
  getCourse: (id) => request(`/courses/${id}`),
  createCourse: (payload) =>
    request("/courses", { method: "POST", body: JSON.stringify(payload) }),
  updateCourse: (id, payload) =>
    request(`/courses/${id}`, { method: "PATCH", body: JSON.stringify(payload) }),
  deleteCourse: (id) => request(`/courses/${id}`, { method: "DELETE" }),

  getAssignments: () => request("/assignments"),
  getAssignmentsByCourse: (courseId) => request(`/assignments?courseId=${courseId}`),
  createAssignment: (payload) =>
    request("/assignments", { method: "POST", body: JSON.stringify(payload) }),
  updateAssignment: (id, payload) =>
    request(`/assignments/${id}`, { method: "PATCH", body: JSON.stringify(payload) }),
  deleteAssignment: (id) => request(`/assignments/${id}`, { method: "DELETE" }),

  getSubmissions: () => request("/submissions"),
  createSubmission: (payload) =>
    request("/submissions", { method: "POST", body: JSON.stringify(payload) }),
  updateSubmission: (id, payload) =>
    request(`/submissions/${id}`, { method: "PATCH", body: JSON.stringify(payload) }),

  getGrades: () => request("/grades"),
  createGrade: (payload) =>
    request("/grades", { method: "POST", body: JSON.stringify(payload) }),
  updateGrade: (id, payload) =>
    request(`/grades/${id}`, { method: "PATCH", body: JSON.stringify(payload) }),
};
