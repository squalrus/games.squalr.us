import { Component } from 'react';

// Wraps the live sections: if one throws while rendering, it disappears
// (or shows `fallback`) instead of taking the page down with it.
export default class ErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(err) {
    console.warn('Live section hidden after an error:', err);
  }

  render() {
    return this.state.failed ? this.props.fallback ?? null : this.props.children;
  }
}
