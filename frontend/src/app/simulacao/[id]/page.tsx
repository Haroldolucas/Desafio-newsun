'use client'

import { useParams, useRouter } from 'next/navigation'
import { useState } from 'react'
import axios from 'axios'

export default function SimulacaoDetalhes() {
  const { id } = useParams()
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  async function handleDelete() {
    if (!confirm('Tem certeza que deseja excluir esta simulação?')) return
    setLoading(true)
    try {
      await axios.delete(`/api/simulacoes/${id}`)
      alert('Simulação excluída com sucesso!')
      router.push('/listagem')
    } catch (err) {
      alert('Erro ao excluir simulação')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6">
      <h1 className="text-2xl text-white mb-4">Detalhes da Simulação {id}</h1>

      {/* Botões de ação */}
      <div className="flex gap-4">
        <button 
          onClick={() => router.push(`/simulacao/${id}/editar`)} 
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          Editar
        </button>

        <button 
          onClick={handleDelete} 
          disabled={loading}
          className="bg-red-600 text-white px-4 py-2 rounded-lg"
        >
          {loading ? 'Excluindo...' : 'Excluir'}
        </button>
      </div>
    </main>
  )
}
