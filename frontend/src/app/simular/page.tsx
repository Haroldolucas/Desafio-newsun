'use client'

import { FormEvent, useState } from 'react'
import { api } from '../../services/api'
import Image from 'next/image'

export default function Simular() {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [telefone, setTelefone] = useState('')
  const [file, setFile] = useState<File | null>(null)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    try {
      if (!file) {
        alert('Selecione uma fatura de energia (PDF ou imagem)')
        return
      }

      console.log('API baseURL:', api.defaults.baseURL)

      const formData = new FormData()
      formData.append('nome', nome)
      formData.append('email', email)
      formData.append('telefone', telefone)
      formData.append('file', file)

      const unidades = [
        {
          codigoDaUnidadeConsumidora: Date.now().toString(),
          modeloFasico: "monofasico",
          enquadramento: "B1",
          historicoDeConsumoEmKWH: [
            { consumoForaPontaEmKWH: 200, mesDoConsumo: new Date().toISOString() }
          ]
        }
      ]
      formData.append('unidades', JSON.stringify(unidades))

      const response = await api.post('/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })

      setNome('')
      setEmail('')
      setTelefone('')
      setFile(null)
      alert(response.data.message)
    } catch (err: unknown) {
      if (typeof err === 'object' && err !== null && 'response' in err) {
        const errorResponse = (err as { response?: { data?: unknown } }).response
        console.error(errorResponse?.data || err)
        alert('Erro ao salvar simulação')
      } else {
        console.error(err)
        alert('Erro ao salvar simulação')
      }
    }
  }

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center p-4">
      
      {/* Background */}

      <div className="relative z-10 mb-8">
        <Image 
          src="/images/logo-new-sun-blue.png" 
          alt="Logo NewSun" 
          width={200} 
          height={80} 
          className="h-20 w-auto" 
        />
      </div>

      {/* Formulário */}
      <div className="relative z-10 w-full max-w-sm bg-white/5 backdrop-blur-lg border border-white/10 p-10 rounded-3xl shadow-2xl">
        <h2 className="text-2xl font-semibold text-white mb-8 text-center">Nova simulação</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input value={nome} onChange={e => setNome(e.target.value)} placeholder="Nome" className="w-full bg-black/40 border border-white/10 p-3 rounded-lg text-white placeholder-gray-400 outline-none focus:border-blue-500" />
          <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" className="w-full bg-black/40 border border-white/10 p-3 rounded-lg text-white placeholder-gray-400 outline-none focus:border-blue-500" />
          <input value={telefone} onChange={e => setTelefone(e.target.value)} placeholder="Telefone" className="w-full bg-black/40 border border-white/10 p-3 rounded-lg text-white placeholder-gray-400 outline-none focus:border-blue-500" />

          <input 
            type="file" 
            accept=".pdf,image/*"
            onChange={e => setFile(e.target.files?.[0] || null)} 
            className="w-full bg-black/40 border border-white/10 p-3 rounded-lg text-white outline-none 
                       file:text-white file:bg-blue-600 file:border-none file:rounded-lg 
                       file:px-3 file:py-1 file:cursor-pointer" 
          />

          <button 
            type="submit" 
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-lg mt-4 transition-all active:scale-95"
          >
            Salvar
          </button>
        </form>
      </div>
    </div>
  )
}
