import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
    };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="Errorpage__container" data-testid="error-boundary">
          <div className="Errorpage__card">
            <h1 className="Errorpage__title">Page Load Failure</h1>
            <p className="Errorpage__message">
              We encountered an unexpected issue while loading the page. Please
              try refreshing the page or contact IT support if the issue
              persists.
            </p>
            <pre className="Errorpage__errorDetails">
              {this.state.error?.message}
            </pre>
            <button variant="contained" onClick={this.handleReload}>
              Retry
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
