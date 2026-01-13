import { useContext, useState } from "react";
import { MainContext } from "../context/MainContext";

function TaskItem({ task }) {
  const { dispatch } = useContext(MainContext);
  const [edit, setEdit] = useState(false);
  const [title, setTitle] = useState(task.title);

  return (
    <li className="task">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() =>
          dispatch({ type: "TOGGLE_TASK", payload: task.id })
        }
      />

      {edit ? (
        <input value={title} onChange={(e) => setTitle(e.target.value)} />
      ) : (
        <span
          style={{
            textDecoration: task.completed ? "line-through" : "none",
          }}
        >
          {task.title}
        </span>
      )}

      {edit ? (
        <button
          onClick={() => {
            dispatch({
              type: "EDIT_TASK",
              payload: { id: task.id, title },
            });
            setEdit(false);
          }}
        >
          Save
        </button>
      ) : (
        <button onClick={() => setEdit(true)}>Edit</button>
      )}

      <button
        className="danger"
        onClick={() =>
          dispatch({ type: "REMOVE_TASK", payload: task.id })
        }
      >
        Delete
      </button>
    </li>
  );
}

export default TaskItem;
