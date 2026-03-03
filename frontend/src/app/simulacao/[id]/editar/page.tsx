'use client'

import { useParams, useRouter } from 'next/navigation'
import { useState } from 'react'
import axios from 'axios'

export default function EditarSimulacao() {
  const { id } = useParams()
  const router = useRouter()
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [telefone, setTelefone] = useState('')

  async function handleUpdate(e: React.FormEvent) {
    e.preventDefault()
    try {
      await axios.put(`http://localhost:3000/simulacoes/${id}`, {
  nome,
  email,
  telefone
})
      alert('Simulação atualizada com sucesso!')
      router.push(`/simulacao/${id}`)
    } catch (err) {
      alert('Erro ao atualizar simulação')
    }
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6">
      <h1 className="text-2xl text-white mb-6">Editar Simulação {id}</h1>

      <form onSubmit={handleUpdate} className="space-y-4 w-full max-w-md">
        <input value={nome} onChange={e => setNome(e.target.value)} placeholder="Nome" className="w-full p-3 rounded-lg" />
        <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" className="w-full p-3 rounded-lg" />
        <input value={telefone} onChange={e => setTelefone(e.target.value)} placeholder="Telefone" className="w-full p-3 rounded-lg" />

        <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-lg">
          Salvar alterações
        </button>
      </form>
    </main>
  )
}