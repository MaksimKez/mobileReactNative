import React, { Component, type ErrorInfo, type ReactNode } from 'react';
import { ErrorView } from '@/shared/components/ui';

interface Props {
  children: ReactNode;
  fallbackMessage?: string;
  retryLabel?: string;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message || 'Unexpected error' };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('ErrorBoundary:', error, info.componentStack);
  }

  handleRetry = () => {
    this.setState({ hasError: false, message: '' });
  };

  render() {
    if (this.state.hasError) {
      return (
        <ErrorView
          message={this.props.fallbackMessage ?? this.state.message}
          retryLabel={this.props.retryLabel}
          onRetry={this.handleRetry}
        />
      );
    }

    return this.props.children;
  }
}
