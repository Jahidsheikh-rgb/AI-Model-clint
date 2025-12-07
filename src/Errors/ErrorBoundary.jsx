import { Component } from "react";

class ErrorBoundary extends Component {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  componentDidCatch(error) { console.error(error); }
  render() { return this.state.hasError ? <h1>Error occurred</h1> : this.props.children; }
}

export default ErrorBoundary;
