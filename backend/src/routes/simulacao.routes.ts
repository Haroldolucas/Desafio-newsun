import { Router } from 'express'
import {
  criarSimulacao,
  listarSimulacoes,
  buscarSimulacaoPorId,
  atualizarSimulacao,
  deletarSimulacao
} from '../controllers/simulacao.controller'

const router = Router()

router.post('/', criarSimulacao)
router.get('/', listarSimulacoes)
router.get('/:id', buscarSimulacaoPorId)
router.put('/:id', atualizarSimulacao)
router.delete('/:id', deletarSimulacao)

export default router
