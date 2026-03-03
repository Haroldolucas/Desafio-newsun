export function validarLead(data) {
    const { nome, email, telefone, unidades } = data;
    if (!nome) {
        throw new Error('Nome é obrigatório');
    }
    if (!email) {
        throw new Error('Email é obrigatório');
    }
    if (!telefone) {
        throw new Error('Telefone é obrigatório');
    }
    if (!unidades || unidades.length === 0) {
        throw new Error('É necessário informar pelo menos uma unidade');
    }
}
//# sourceMappingURL=validators.js.map