'use client'

import Link from 'next/link'

export default function Listagem() {
  const simulacoes = [
    { id: 1, nome: 'Simulação Residencial', data: '2026-02-28' },
    { id: 2, nome: 'Simulação Comercial', data: '2026-02-27' },
    { id: 3, nome: 'Simulação Industrial', data: '2026-02-25' },
  ]

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6">
      {/* Logo */}
      <div className="mb-12 flex flex-col items-center">
        <img 
          src="/images/logo-new-sun-blue.png" 
          alt="NewSun Energy Group" 
          className="h-20 md:h-28 w-auto object-contain" 
        />
        <p className="text-sm text-slate-500 mt-2 uppercase tracking-widest">Energy Group</p>
      </div>

      {/* Lista */}
      <div className="w-full max-w-2xl bg-white/5 backdrop-blur-lg border border-white/10 p-8 rounded-3xl shadow-2xl">
        <h1 className="text-2xl font-semibold text-white mb-6 text-center">Simulações Salvas</h1>

        <ul className="space-y-4">
          {simulacoes.map(sim => (
            <li key={sim.id} className="flex justify-between items-center bg-slate-800/60 border border-white/10 rounded-xl p-4 hover:bg-slate-700/80 transition">
              <div>
                <p className="text-white font-medium">{sim.nome}</p>
                <p className="text-xs text-slate-400">Data: {sim.data}</p>
              </div>
              <Link href={`/simulacao/${sim.id}`}>
                <button className="text-blue-400 hover:text-blue-300 text-sm font-semibold">Ver detalhes</button>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <footer className="absolute bottom-6 left-6">
        <p className="text-xs text-slate-600 font-mono">v1.0.0 | NewSun Plataforma de Simulação</p>
      </footer>
    </main>
  )
}
