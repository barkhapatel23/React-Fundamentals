import React, { useState } from "react";

function LoginLogout() {
  // State to track login status
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Toggle login status
  const handleButtonClick = () => {
    setIsLoggedIn(!isLoggedIn);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>
        {isLoggedIn ? "Welcome User!" : "Please Login"}
      </h1>

      <button onClick={handleButtonClick}>
        {isLoggedIn ? "Logout" : "Login"}
      </button>
    </div>
  );
}

export default LoginLogout;