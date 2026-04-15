
import React, { Component } from 'react';

class Count extends Component {
  constructor() {
    super();
    this.state = {
      count: 0
    };
  }

  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };

  decrement = () => {
    this.setState({count:this.state.count <=0 ? 0:this.state.count-1 });
  };

  reset = () => {
    this.setState({ count: 0 });
  };

  render() {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h1>Counter: {this.state.count}</h1>

        <button onClick={this.increment}style={{ marginLeft: "10px",backgroundColor:'lightblue',padding:'9px',cursor:'pointer'}}>Increment</button>
        <button onClick={this.decrement} style={{ marginLeft: "10px",backgroundColor:'lightblue',padding:'9px',cursor:'pointer' }}>
          Decrement
        </button>
        <button onClick={this.reset} style={{ marginLeft: "10px",backgroundColor:'lightblue',padding:'9px',cursor:'pointer'  }}>
          Reset
        </button>
      </div>
    );
  }
}

export default Count;
