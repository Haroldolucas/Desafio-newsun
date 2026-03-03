import { Request, Response } from 'express';
import * as simulacaoService from '../services/simulacao.service';
import { CriarBody, ListarQuery } from '../types';

const getErrorMessage = (err: unknown) =>
  err instanceof Error ? err.message : 'Erro interno';

export async function criarSimulacao(
  req: Request<{}, {}, CriarBody>,
  res: Response
) {
  try {
    const simulacao = await simulacaoService.criar(req.body);
    return res.status(201).json(simulacao);
  } catch (err: unknown) {
    return res.status(400).json({ error: getErrorMessage(err) });
  }
}

export async function listarSimulacoes(
  req: Request<{}, {}, {}, ListarQuery>,
  res: Response
) {
  try {
    const simulacoes = await simulacaoService.listar(req.query);
    return res.json(simulacoes);
  } catch (err: unknown) {
    return res.status(400).json({ error: getErrorMessage(err) });
  }
}

export async function buscarSimulacaoPorId(req: Request, res: Response) {
  try {
    const id = String(req.params.id);
    const simulacao = await simulacaoService.buscarPorId(id);

    if (!simulacao) {
      return res.status(404).json({ error: 'Simulação não encontrada' });
    }

    return res.json(simulacao);
  } catch (err: unknown) {
    return res.status(400).json({ error: getErrorMessage(err) });
  }
}

export async function atualizarSimulacao(req: Request, res: Response) {
  try {
    const id = String(req.params.id);
    const simulacaoAtualizada = await simulacaoService.atualizar(id, req.body);

    if (!simulacaoAtualizada) {
      return res.status(404).json({ error: 'Simulação não encontrada' });
    }

    return res.json(simulacaoAtualizada);
  } catch (err: unknown) {
    return res.status(400).json({ error: getErrorMessage(err) });
  }
}

export async function deletarSimulacao(req: Request, res: Response) {
  try {
    const id = String(req.params.id);

    const simulacaoDeletada = await simulacaoService.deletar(id);

    if (!simulacaoDeletada) {
      return res.status(404).json({ error: 'Simulação não encontrada' });
    }

    return res.status(200).json({
      success: true,
      simulacaoDeletada
    });

  } catch (err: unknown) {
    return res.status(500).json({ error: getErrorMessage(err) });
  }
}
