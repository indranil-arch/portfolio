import { Component, type ReactNode } from "react";

export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (this.state.failed) {
      return (
        <main className="min-h-screen grid place-items-center p-8 text-center">
          <div>
            <h1 className="display text-4xl mb-4">Something went wrong.</h1>
            <p className="text-mute mb-6">Please refresh the page.</p>
            <button className="btn btn-primary" onClick={() => location.reload()}>Reload</button>
          </div>
        </main>
      );
    }
    return this.props.children;
  }
}
