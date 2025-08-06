import { useState } from "react";
import "./App.css";

function App() {
  const bool = true;
  const todos = ["Tache une", "Tache deux"];

  const [count, setCount] = useState(0);

  const clicked = () => {
    setCount(count + 1);
  };

  return (
    <>
      {bool ? <h1>Bonjour les gens</h1> : "Non"}
      <ul>
        {todos.map((param) => (
          <li key={param}>{param}</li>
        ))}
      </ul>

      <span>Count: {count}</span>
      <br />
      <br />
      <button onClick={clicked}>Incrémenter</button>
    </>
  );
}

export default App;
