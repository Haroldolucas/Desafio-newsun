import { Router } from 'express';
import { criarSimulacao, listarSimulacoes, buscarSimulacaoPorId, atualizarSimulacao, deletarSimulacao } from '../controllers/simulacao.controller';
const router = Router();
router.post('/simulacoes', criarSimulacao);
router.get('/simulacoes', listarSimulacoes);
router.get('/simulacoes/:id', buscarSimulacaoPorId);
router.put('/simulacoes/:id', atualizarSimulacao);
router.delete('/simulacoes/:id', deletarSimulacao);
export default router;
//# sourceMappingURL=simulacao.routes.js.map