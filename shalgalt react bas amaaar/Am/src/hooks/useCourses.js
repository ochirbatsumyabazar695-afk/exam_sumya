import { useCallback, useEffect, useMemo, useReducer } from "react";
import { api } from "../services/api";

const initialState = {
  courses: [],
  loading: true,
  error: "",
};

function coursesReducer(state, action) {
  switch (action.type) {
    case "loading":
      return { ...state, loading: true, error: "" };
    case "loaded":
      return { ...state, loading: false, courses: action.payload };
    case "failed":
      return { ...state, loading: false, error: action.payload };
    case "created":
      return { ...state, courses: [action.payload, ...state.courses] };
    case "updated":
      return {
        ...state,
        courses: state.courses.map((course) =>
          course.id === action.payload.id ? action.payload : course,
        ),
      };
    case "deleted":
      return {
        ...state,
        courses: state.courses.filter((course) => course.id !== action.payload),
      };
    default:
      return state;
  }
}

export function useCourses(filters = {}) {
  const [state, dispatch] = useReducer(coursesReducer, initialState);

  const loadCourses = useCallback(async () => {
    dispatch({ type: "loading" });
    try {
      const data = await api.getCourses();
      dispatch({ type: "loaded", payload: data });
    } catch (error) {
      dispatch({ type: "failed", payload: error.message });
    }
  }, []);

  useEffect(() => {
    loadCourses();
  }, [loadCourses]);

  const createCourse = useCallback(async (payload) => {
    const created = await api.createCourse(payload);
    dispatch({ type: "created", payload: created });
    return created;
  }, []);

  const updateCourse = useCallback(async (id, payload) => {
    const updated = await api.updateCourse(id, payload);
    dispatch({ type: "updated", payload: updated });
    return updated;
  }, []);

  const deleteCourse = useCallback(async (id) => {
    await api.deleteCourse(id);
    dispatch({ type: "deleted", payload: id });
  }, []);

  const filteredCourses = useMemo(() => {
    const search = (filters.search ?? "").toLowerCase();
    const category = filters.category ?? "all";
    const status = filters.status ?? "all";

    return state.courses.filter((course) => {
      const matchesSearch =
        course.title.toLowerCase().includes(search) ||
        course.description.toLowerCase().includes(search);
      const matchesCategory = category === "all" || course.category === category;
      const matchesStatus = status === "all" || course.status === status;
      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [state.courses, filters.search, filters.category, filters.status]);

  const categories = useMemo(
    () => [...new Set(state.courses.map((course) => course.category))],
    [state.courses],
  );

  return {
    ...state,
    courses: filteredCourses,
    categories,
    loadCourses,
    createCourse,
    updateCourse,
    deleteCourse,
  };
}
