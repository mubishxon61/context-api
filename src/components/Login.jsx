import { useContext, useState } from "react";
import { MainContext } from "../context/MainContext";

function Login() {
  const { dispatch } = useContext(MainContext);
  const [name, setName] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    dispatch({ type: "LOGIN", payload: { name } });
  };

  return (
    <div className="app">
      <h2> Login</h2>
      <form onSubmit={submitHandler}>
        <input
          placeholder="Ismingiz..."
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button>Login</button>
      </form>
    </div>
  );
}

export default Login;
