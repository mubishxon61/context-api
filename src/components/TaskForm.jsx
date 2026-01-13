import { useContext, useState } from "react";
import { MainContext } from "../context/MainContext";

function TaskForm() {
  const { dispatch } = useContext(MainContext);
  const [title, setTitle] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    dispatch({
      type: "ADD_TASK",
      payload: { id: Date.now(), title, completed: false },
    });

    setTitle("");
  };

  return (
    <form onSubmit={submitHandler}>
      <input
        placeholder="New task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button>Add</button>
    </form>
  );
}

export default TaskForm;

