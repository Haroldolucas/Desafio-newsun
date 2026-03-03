import { Router } from 'express'
import multer from 'multer'
import { uploadSimulacao } from '../controllers/upload.controller'

const router = Router()

const upload = multer({ dest: 'uploads/' })

router.post('/', upload.single('file'), uploadSimulacao)

export default router
