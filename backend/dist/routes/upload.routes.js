import { Router } from 'express';
import multer from 'multer';
import { processarUpload } from '../controllers/upload.controller';
const router = Router();
const upload = multer({ dest: 'uploads/' });
router.post('/upload', upload.single('file'), processarUpload);
export default router;
//# sourceMappingURL=upload.routes.js.map