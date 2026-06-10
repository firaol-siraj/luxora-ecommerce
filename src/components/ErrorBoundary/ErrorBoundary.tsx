import { Component, type ErrorInfo, type ReactNode } from 'react'
import { Button } from '@/components/ui/Button/Button'

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('ErrorBoundary caught:', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
          <h1 className="text-2xl font-semibold">Something went wrong</h1>
          <p className="mt-2 text-foreground-muted">
            An unexpected error occurred. Please refresh the page.
          </p>
          <Button
            className="mt-6"
            onClick={() => window.location.reload()}
          >
            Refresh Page
          </Button>
        </div>
      )
    }

    return this.props.children
  }
}
