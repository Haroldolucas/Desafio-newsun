// Cada consumo mensal da unidade
export type ConsumoDTO = {
  consumoForaPontaEmKWH: number
  mesDoConsumo: string // formato ISO: "2024-01-01T00:00:00Z"
}

// Dados de uma unidade consumidora
export type UnidadeDTO = {
  codigoDaUnidadeConsumidora: string
  modeloFasico: 'monofasico' | 'bifasico' | 'trifasico'
  enquadramento: 'AX' | 'B1' | 'B2' | 'B3'
  historicoDeConsumoEmKWH: ConsumoDTO[]
}

// Estrutura para criar uma simulação
export type CriarBody = {
  nome: string
  email: string
  telefone: string
  unidades: UnidadeDTO[]
  arquivo?: string
}

// Estrutura para filtros de listagem
export type ListarQuery = {
  nome?: string
  email?: string
}
