import React from "react";

function FruitList() {
  // Array of fruits
  const fruits = ["Apple", "Banana", "Cherry", "Orange", "Mango"];

  return (
    <div style={{ margin: "20px" }}>
      <h1>Fruit List</h1>

      <ul>
        {fruits.map((fruit, index) => (
          <li key={index}>{fruit}</li>
        ))}
      </ul>
    </div>
  );
}

export default FruitList;