import React, { useState } from "react";

function InputForm() {
  // State to store input value
  const [text, setText] = useState("");

  // Handle input change
  const handleChange = (event) => {
    setText(event.target.value);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>React Input Form</h1>

      <input
        type="text"
        placeholder="Type something..."
        value={text}
        onChange={handleChange}
      />

      <h2>You typed: {text}</h2>
    </div>
  );
}

export default InputForm;