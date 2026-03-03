import express from 'express'
import cors from 'cors'
import simulacaoRoutes from './routes/simulacao.routes'
import uploadRoutes from './routes/upload.routes'
import { errorMiddleware } from './middlewares/error.middleware'

const app = express()

app.use(cors())
app.use(express.json())
app.use('/simulacoes', simulacaoRoutes)
app.use('/upload', uploadRoutes)

app.use(errorMiddleware)

export default app
