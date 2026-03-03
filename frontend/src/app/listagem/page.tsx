'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import axios from 'axios'

interface Simulacao {
  id: string
  nome: string
  email: string
  telefone: string
}

export default function Listagem() {
  const [simulacoes, setSimulacoes] = useState<Simulacao[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function carregarSimulacoes() {
      try {
        const response = await axios.get('http://localhost:3000/simulacoes')
        setSimulacoes(response.data)
      } catch (error) {
        console.error('Erro ao carregar simulações:', error)
      } finally {
        setLoading(false)
      }
    }

    carregarSimulacoes()
  }, [])

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6">

      {/* Logo */}
      <div className="mb-12 flex flex-col items-center">
        <img
          src="/images/logo-new-sun-blue.png"
          alt="NewSun Energy Group"
          className="h-20 md:h-28 w-auto object-contain"
        />
        <p className="text-sm text-slate-500 mt-2 uppercase tracking-widest">
          Energy Group
        </p>
      </div>

      {/* Card principal */}
      <div className="w-full max-w-2xl bg-white/5 backdrop-blur-lg border border-white/10 p-8 rounded-3xl shadow-2xl">
        <h1 className="text-2xl font-semibold text-white mb-6 text-center">
          Simulações Salvas
        </h1>

        {loading && (
          <p className="text-center text-slate-400">
            Carregando simulações...
          </p>
        )}

        {!loading && simulacoes.length === 0 && (
          <p className="text-center text-slate-400">
            Nenhuma simulação encontrada.
          </p>
        )}

        {!loading && simulacoes.length > 0 && (
          <ul className="space-y-4">
            {simulacoes.map(simulacao => (
              <li
                key={simulacao.id}
                className="flex justify-between items-center bg-slate-800/60 border border-white/10 rounded-xl p-4 hover:bg-slate-700/80 transition"
              >
                <div>
                  <p className="text-white font-medium">
                    {simulacao.nome}
                  </p>
                  <p className="text-xs text-slate-400">
                    Email: {simulacao.email}
                  </p>
                  <p className="text-xs text-slate-400">
                    Telefone: {simulacao.telefone}
                  </p>
                </div>

                <Link href={`/simulacao/${simulacao.id}`}>
                  <button className="text-blue-400 hover:text-blue-300 text-sm font-semibold">
                    Editar
                  </button>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Rodapé */}
      <footer className="absolute bottom-6 left-6">
        <p className="text-xs text-slate-600 font-mono">
          v1.0.0 | NewSun Plataforma de Simulação
        </p>
      </footer>
    </main>
  )
}