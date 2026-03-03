import { Request, Response } from 'express'
import * as simulacaoService from '../services/simulacao.service'
import { CriarBody } from '../types'

const getErrorMessage = (err: unknown) =>
  err instanceof Error ? err.message : 'Erro interno'

export async function uploadSimulacao(
  req: Request,
  res: Response
) {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'Você precisa enviar um arquivo.' })
    }

    let unidades = []
    if (req.body.unidades) {
      try {
        unidades = JSON.parse(req.body.unidades)
      } catch (e) {
        return res.status(400).json({ error: 'Formato inválido para unidades. Envie um JSON válido.' })
      }
    }

    const dados: CriarBody = {
      nome: req.body.nome,
      email: req.body.email,
      telefone: req.body.telefone,
      unidades, 
      arquivo: req.file.filename
    }

    const simulacao = await simulacaoService.criar(dados)

    return res.status(201).json({
      message: 'Simulação criada com sucesso!',
      simulacao
    })
  } catch (err: unknown) {
    return res.status(400).json({ error: getErrorMessage(err) })
  }
}
