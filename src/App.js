import React, { useState } from "react";

function App() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");

  const increase = () => {
    setCount((prev) => prev + 1);
  };

  const decrease = () => {
    setCount((prev) => prev - 1);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div className="container">
      <h1>Interactive Counter</h1>

      <h2>{count}</h2>

      <p>Count: {text}</p>

      <input
        type="text"
        placeholder="Input a number"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <div className="buttons">

        <button onClick={increase}>Increase</button>
        <button onClick={decrease}>Decrease</button>
        <button onClick={reset}>Reset</button>
      </div>

      {count >= 5 && <h3 className="goal">Goal Reached!</h3>}
    </div>
  );
}

export default App;
