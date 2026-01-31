import React from "react";

export class ErrorBoundary extends React.Component {
  state = { hasError: false, error: null };

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="app-root" style={{ padding: "2rem", textAlign: "center" }}>
          <div className="panel" style={{ maxWidth: "480px", margin: "0 auto" }}>
            <h1 style={{ color: "var(--danger)", marginBottom: "0.5rem" }}>Something went wrong</h1>
            <p style={{ color: "var(--text-muted)", marginBottom: "1rem" }}>
              {this.state.error?.message || "An unexpected error occurred."}
            </p>
            <button
              type="button"
              className="primary-btn"
              onClick={() => this.setState({ hasError: false, error: null })}
            >
              Try again
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
