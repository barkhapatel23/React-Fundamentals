import React, { Component } from "react";

class UsersData extends Component {
  constructor(props) {
    super(props);

    // State
    this.state = {
      users: [],
      loading: true
    };
  }

  // Fetch data when component mounts
  componentDidMount() {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => {
        this.setState({
          users: data,
          loading: false
        });
      })
      .catch((error) => {
        console.log("Error fetching data:", error);
      });
  }

  render() {
    return (
      <div style={{ margin: "20px" }}>
        <h1>User List</h1>

        {this.state.loading ? (
          <p>Loading...</p>
        ) : (
          <ul>
            {this.state.users.map((user) => (
              <li key={user.id}>
                {user.name} - {user.email}
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }
}

export default UsersData;