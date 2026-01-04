'use client'

// Wrapper component for contact page to ensure proper spacing
export default function ContactPageWrapper({ children }: { children: React.ReactNode }) {
  return <div className="pt-20">{children}</div>
}
