import React, { useState } from "react";

function ClickButton() {
  // State for button text
  const [message, setMessage] = useState("Not Clicked");

  // Event handler
  const handleClick = () => {
    setMessage("Clicked!");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>{message}</h2>

      <button onClick={handleClick}>
        Click Me
      </button>
    </div>
  );
}

export default ClickButton;