import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || 'An unexpected error occurred.'
    };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  handleReload = () => {
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          style={{
            minHeight: '70vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem',
            textAlign: 'center',
            background: 'var(--bg-primary, #0b0b0f)',
            color: 'var(--text-primary, #ffffff)'
          }}
        >
          <h1 style={{ fontSize: '1.8rem', marginBottom: '0.75rem' }}>
            Something went wrong
          </h1>
          <p style={{ color: 'var(--text-secondary, #a1a1aa)', maxWidth: '480px', marginBottom: '1.5rem' }}>
            {this.state.errorMessage}
          </p>
          <button
            type="button"
            onClick={this.handleReload}
            style={{
              padding: '0.75rem 1.5rem',
              borderRadius: '10px',
              border: 'none',
              background: '#e50914',
              color: '#ffffff',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            Return to Showroom
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
