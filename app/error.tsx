'use client'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-black-950 px-4">
      <div className="text-center max-w-md">
        <h2 className="text-4xl font-bold mb-4 gold-gradient-text">Something went wrong!</h2>
        <p className="text-gray-warm-200 mb-8">{error.message}</p>
        <button
          onClick={reset}
          className="px-6 py-3 bg-gradient-to-r from-gold-600 to-gold-neon rounded-full font-semibold text-black-950 hover:opacity-90 transition-opacity golden-glow"
        >
          Try again
        </button>
      </div>
    </div>
  )
}
