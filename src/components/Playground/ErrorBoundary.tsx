import { Component, ErrorInfo, ReactNode } from "react";

type Props = { children: ReactNode };
type State = { hasError: boolean; message?: string };

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message };
  }

  componentDidCatch(error: Error, _info: ErrorInfo) {
    // no-op logging hook
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-3 bg-red-900 text-red-100 text-sm">
          <strong>Render Error:</strong> {this.state.message}
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;


