import { Component } from "react";

class ErrorBoundray extends Component {
  state = {
    hasError: false,
  };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error(error);
    console.error(info);
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <h1>Something went wrong</h1>
    );
  }
}

export default ErrorBoundray;