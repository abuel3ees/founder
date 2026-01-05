import type { PropsWithChildren } from "react"

export default function Layout({ children }: PropsWithChildren) {
  return (
    <div className="font-sans antialiased">
      {children}
    </div>
  )
}
