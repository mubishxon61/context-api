import { useContext } from "react";
import { MainContext } from "../context/MainContext";

function Filter() {
  const { state, dispatch } = useContext(MainContext);

  return (
    <div className="filters">
      {["all", "active", "completed"].map((f) => (
        <button
          key={f}
          className={state.filter === f ? "active" : ""}
          onClick={() => dispatch({ type: "SET_FILTER", payload: f })}
        >
          {f}
        </button>
      ))}
    </div>
  );
}

export default Filter;

