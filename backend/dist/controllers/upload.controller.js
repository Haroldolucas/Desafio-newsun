import axios from 'axios';
import fs from 'fs';
export async function processarUpload(req, res) {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'Nenhum arquivo enviado' });
        }
        const filePath = req.file.path;
        const fileStream = fs.createReadStream(filePath);
        const response = await axios.post('https://magic-pdf.solarium.newsun.energy/api/decode', fileStream, {
            headers: {
                'Content-Type': req.file.mimetype
            }
        });
        return res.json({
            message: 'Arquivo enviado e processado com sucesso!',
            dadosDecodificados: response.data
        });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ error: 'Erro ao processar upload' });
    }
}
//# sourceMappingURL=upload.controller.js.map