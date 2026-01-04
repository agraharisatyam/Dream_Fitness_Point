export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-black-950">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-gold-neon border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-gray-warm-200">Loading...</p>
      </div>
    </div>
  )
}
