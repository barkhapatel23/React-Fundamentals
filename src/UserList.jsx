import React from "react";

function UserList() {
  // Array of users with unique IDs
  const users = [
    { id: 1, name: "John" },
    { id: 2, name: "Emma" },
    { id: 3, name: "Michael" },
    { id: 4, name: "Sophia" }
  ];

  return (
    <div style={{ margin: "20px" }}>
      <h1>User List</h1>

      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserList;