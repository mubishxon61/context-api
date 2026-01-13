export const initialState = {
  user: JSON.parse(localStorage.getItem("user")) || null,
  theme: localStorage.getItem("theme") || "light",
  tasks: JSON.parse(localStorage.getItem("tasks")) || [],
  filter: "all",
};

export function reducer(state, action) {
  switch (action.type) {
    case "LOGIN":
      localStorage.setItem("user", JSON.stringify(action.payload));
      return { ...state, user: action.payload };

    case "LOGOUT":
      localStorage.removeItem("user");
      return { ...state, user: null };

    case "TOGGLE_THEME":
      const theme = state.theme === "light" ? "dark" : "light";
      localStorage.setItem("theme", theme);
      return { ...state, theme };

    case "ADD_TASK":
      const newTasks = [...state.tasks, action.payload];
      localStorage.setItem("tasks", JSON.stringify(newTasks));
      return { ...state, tasks: newTasks };

    case "REMOVE_TASK":
      const filtered = state.tasks.filter(t => t.id !== action.payload);
      localStorage.setItem("tasks", JSON.stringify(filtered));
      return { ...state, tasks: filtered };

    case "TOGGLE_TASK":
      const toggled = state.tasks.map(t =>
        t.id === action.payload ? { ...t, completed: !t.completed } : t
      );
      localStorage.setItem("tasks", JSON.stringify(toggled));
      return { ...state, tasks: toggled };

    case "EDIT_TASK":
      const edited = state.tasks.map(t =>
        t.id === action.payload.id
          ? { ...t, title: action.payload.title }
          : t
      );
      localStorage.setItem("tasks", JSON.stringify(edited));
      return { ...state, tasks: edited };

    case "SET_FILTER":
      return { ...state, filter: action.payload };

    default:
      return state;
  }
}
