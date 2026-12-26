import { Component, ReactNode } from "react";
import { ErrorPage } from "./error-page";

/** Shows the error page instead of an empty one when rendering fails. */
export class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    return this.state.hasError ? <ErrorPage /> : this.props.children;
  }
}
