import { ReactNode } from 'react'
import './globals.css'

type Props = {
  children: ReactNode
}

export default function RootLayout({ children }: Props) {
  return (
    <html lang="pt-BR">
      <body className="relative min-h-screen">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/backgroundsolar.png')" }}
        />

        <div className="absolute inset-0 bg-black/50" />

        <main className="relative z-10 min-h-screen">
          {children}
        </main>

      </body>
    </html>
  )
}
