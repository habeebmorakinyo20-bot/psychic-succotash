import React, { useState } from "react";

function App() {
  const [message, setMessage] = useState("Hello, Please click the button below!");

  const handleClick = () => {
    setMessage("You clicked the button!");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>{message}</h1>
      <button
        onClick={handleClick}
        style={{
          padding: "10px 20px",
          fontSize: "16px",
          borderRadius: "8px",
          cursor: "pointer",
          backgroundColor: "#007bff",
          color: "#fff",
          border: "none",
        }}
      >
        Click Me
      </button>
    </div>
  );
}

export default App;