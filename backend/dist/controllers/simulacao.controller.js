import * as simulacaoService from '../services/simulacao.service';
const getErrorMessage = (err) => err instanceof Error ? err.message : 'Erro interno';
export async function criarSimulacao(req, res) {
    try {
        const simulacao = await simulacaoService.criar(req.body);
        return res.status(201).json(simulacao);
    }
    catch (err) {
        return res.status(400).json({ error: getErrorMessage(err) });
    }
}
export async function listarSimulacoes(req, res) {
    try {
        const simulacoes = await simulacaoService.listar(req.query);
        return res.json(simulacoes);
    }
    catch (err) {
        return res.status(400).json({ error: getErrorMessage(err) });
    }
}
export async function buscarSimulacaoPorId(req, res) {
    try {
        const idParam = req.params.id;
        const id = Array.isArray(idParam) ? idParam[0] : idParam;
        const simulacao = await simulacaoService.buscarPorId(id);
        if (!simulacao) {
            return res.status(404).json({ error: 'Simulação não encontrada' });
        }
        return res.json(simulacao);
    }
    catch (err) {
        return res.status(400).json({ error: getErrorMessage(err) });
    }
}
export async function atualizarSimulacao(req, res) {
    try {
        const idParam = req.params.id;
        const id = Array.isArray(idParam) ? idParam[0] : idParam;
        const simulacaoAtualizada = await simulacaoService.atualizar(id, req.body);
        if (!simulacaoAtualizada) {
            return res.status(404).json({ error: 'Simulação não encontrada' });
        }
        return res.json(simulacaoAtualizada);
    }
    catch (err) {
        return res.status(400).json({ error: getErrorMessage(err) });
    }
}
export async function deletarSimulacao(req, res) {
    try {
        const idParam = req.params.id;
        const id = Array.isArray(idParam) ? idParam[0] : idParam;
        const simulacaoDeletada = await simulacaoService.deletar(id);
        if (!simulacaoDeletada) {
            return res.status(404).json({ error: 'Simulação não encontrada' });
        }
        return res.json({ success: true, simulacaoDeletada });
    }
    catch (err) {
        return res.status(400).json({ error: getErrorMessage(err) });
    }
}
//# sourceMappingURL=simulacao.controller.js.map