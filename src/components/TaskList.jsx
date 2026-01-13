import { useContext } from "react";
import { MainContext } from "../context/MainContext";
import TaskItem from "./TaskItem";

function TaskList() {
  const { state } = useContext(MainContext);

  const filteredTasks = state.tasks.filter((task) => {
    if (state.filter === "active") return !task.completed;
    if (state.filter === "completed") return task.completed;
    return true;
  });

  return (
    <ul>
      {filteredTasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </ul>
  );
}

export default TaskList;
