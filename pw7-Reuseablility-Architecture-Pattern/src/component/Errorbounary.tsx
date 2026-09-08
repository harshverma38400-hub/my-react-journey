import React, { Component, ErrorInfo, ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);

    this.state = {
      hasError: false,
    };
  }

  static getDerivedStateFromError(): State { //Error aaya → state ko hasError: true karta hai.
    return {
      hasError: true,
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {    //cosole m dikhan k liya
    console.error("Error:", error);
    console.error("Error Info:", errorInfo);        
  }

  render() {
    if (this.state.hasError) {
      return <h1>Something went wrong!</h1>;  // ya ak callback dene ka liya bss screen pa dikhana k liya
    }

    return this.props.children;
  }
}

export default ErrorBoundary;