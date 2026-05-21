import React, { Component, useState} from "react";


class LifecycleDemo extends Component {
  constructor(props) {
    super(props);

    // State
    this.state = {
      count: 0
    };
  }

  // Runs after component updates
  componentDidUpdate(prevProps, prevState) {
    console.log("Component updated!");

    console.log(
      "Previous Count:",
      prevState.count,
      "| Current Count:",
      this.state.count
    );
  }

  // Runs before component unmounts
  componentWillUnmount() {
    console.log("Component is unmounting!");
  }

  // Increment count
  increaseCount = () => {
    this.setState({
      count: this.state.count + 1
    });
  };


  render() {
    return (
      <div style={{ margin: "20px" }}>
        <h1>Lifecycle Methods Demo</h1>

        <h2>Count: {this.state.count}</h2>

        <button onClick={this.increaseCount}>
          Increase Count
        </button>
      </div>
    );
  }
}

export default LifecycleDemo;