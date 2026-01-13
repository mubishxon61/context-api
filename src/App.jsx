import { useContext } from "react";
import { MainContext } from "./context/MainContext";
import Login from "./components/Login";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import Filter from "./components/Filter";

function App() {
  const { state, dispatch } = useContext(MainContext);

  if (!state.user) return <Login />;

  return (
    <div className={`app ${state.theme === "dark" ? "dark" : ""}`}>
      <div className="header">
        <h1>Task Manager</h1>
        <div>
          <button onClick={() => dispatch({ type: "TOGGLE_THEME" })}>
            {state.theme === "dark" ? "Dark Mode" : "Light Mode"}
          </button>
          <button
            className="danger"
            onClick={() => dispatch({ type: "LOGOUT" })}
          >
            Logout
          </button>
        </div>
      </div>

      <p>Welcome, <b>{state.user.name}</b></p>

      <Filter />
      <TaskForm />
      <TaskList />
    </div>
  );
}

export default App;
