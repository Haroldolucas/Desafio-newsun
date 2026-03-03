export function errorMiddleware(err, req, res, next) {
    if (err instanceof Error) {
        return res.status(400).json({ error: err.message });
    }
    return res.status(500).json({ error: 'Erro interno do servidor' });
}
//# sourceMappingURL=error.middleware.js.map