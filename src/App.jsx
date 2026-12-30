import { Component, useState } from 'react'
import Loader from './loader'
import Portfolio from './portfolio'

// Show the splash on every load, except for visitors who prefer reduced
// motion. Any failure means "skip it".
const shouldShowLoader = () => {
  try {
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  } catch {
    return false
  }
}

// If the loader crashes, drop it so the main page still shows.
class LoaderBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch() {
    this.props.onFail()
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}

export default function App() {
  const [isLoading, setIsLoading] = useState(shouldShowLoader)

  const hideLoader = () => setIsLoading(false)

  return (
    <>
      {/* The page renders immediately; the loader is an overlay on top of it. */}
      <Portfolio />
      {isLoading && (
        <LoaderBoundary onFail={hideLoader}>
          <Loader onComplete={hideLoader} />
        </LoaderBoundary>
      )}
    </>
  )
}
