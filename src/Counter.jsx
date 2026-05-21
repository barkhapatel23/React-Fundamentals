import React, { useState } from "react";

function Counter() {
  // Create state variable
  const [count, setCount] = useState(0);

  // Function to increment count
  const incrementCount = () => {
    setCount(count + 1);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Counter App</h1>

      <h2>Current Count: {count}</h2>

      <button onClick={incrementCount}>
        Increment
      </button>
    </div>
  );
}

export default Counter;