'use client'

import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6">
      <div className="mb-12 flex flex-col items-center">
        <img 
          src="/images/logo-new-sun-blue.png" 
          alt="NewSun Energy Group" 
          className="h-28 md:h-36 w-auto object-contain" 
        />
        <p className="text-sm text-slate-500 mt-2 uppercase tracking-widest">Energy Group</p>
      </div>

      
      <div className="w-full max-w-sm bg-white/5 backdrop-blur-lg border border-white/10 p-10 rounded-3xl shadow-2xl">
        <h1 className="text-2xl font-semibold text-white mb-8 text-center">Sistema de Simulação</h1>

        <nav className="flex flex-col gap-4">
          <Link href="/simular">
            <button className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-4 rounded-xl transition-all active:scale-95">
              Nova simulação
            </button>
          </Link>

          <Link href="/listagem">
            <button className="w-full bg-slate-800/60 hover:bg-slate-700/80 border border-white/10 text-white font-medium py-4 rounded-xl transition-all active:scale-95">
              Ver simulações
            </button>
          </Link>
        </nav>
      </div>

      <footer className="absolute bottom-6 left-6">
        <p className="text-xs text-slate-600 font-mono">v1.0.0 | NewSun Plataforma de Simulação</p>
      </footer>
    </main>
  )
}
