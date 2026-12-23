import { Component } from 'react'

export default class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, info) {
    console.error('Erreur de rendu :', error, info.componentStack)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div role="alert" className="flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center">
          <h1 className="text-2xl font-bold text-main">Une erreur est survenue</h1>
          <p className="text-gray-700">Recharge la page. Si le problème continue, reconnecte-toi.</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="rounded-lg bg-main px-5 py-3 font-semibold text-white hover:bg-main-700"
          >
            Recharger
          </button>
        </div>
      )
    }
    return this.props.children
  }
}