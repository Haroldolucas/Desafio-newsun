import { Request, Response, NextFunction } from 'express'

export function errorMiddleware(
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction
) {
  if (err instanceof Error) {
    return res.status(400).json({ error: err.message })
  }

  return res.status(500).json({ error: 'Erro interno do servidor' })
}
