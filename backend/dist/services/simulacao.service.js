import prisma from '../config/prisma';
import { validarLead } from '../utils/validators';
export async function criar(data) {
    validarLead(data);
    const { nome, email, telefone, unidades } = data;
    const leadExistente = await prisma.lead.findUnique({
        where: { email }
    });
    if (leadExistente) {
        throw new Error('Email já cadastrado');
    }
    return prisma.lead.create({
        data: {
            nome,
            email,
            telefone,
            unidades: {
                create: unidades.map((u) => ({
                    codigoDaUnidadeConsumidora: u.codigoDaUnidadeConsumidora,
                    modeloFasico: u.modeloFasico,
                    enquadramento: u.enquadramento,
                    historicoDeConsumoEmKWH: {
                        create: u.historicoDeConsumoEmKWH.map((c) => ({
                            consumoForaPontaEmKWH: c.consumoForaPontaEmKWH,
                            mesDoConsumo: new Date(c.mesDoConsumo)
                        }))
                    }
                }))
            }
        },
        include: {
            unidades: {
                include: {
                    historicoDeConsumoEmKWH: true
                }
            }
        }
    });
}
export async function listar(query) {
    return prisma.lead.findMany({
        where: {
            email: query.email ? { contains: query.email } : undefined
        },
        include: {
            unidades: {
                include: {
                    historicoDeConsumoEmKWH: true
                }
            }
        }
    });
}
export async function buscarPorId(id) {
    return prisma.lead.findUnique({
        where: { id },
        include: {
            unidades: {
                include: {
                    historicoDeConsumoEmKWH: true
                }
            }
        }
    });
}
export async function atualizar(id, data) {
    return prisma.lead.update({
        where: { id },
        data: {
            nome: data.nome,
            email: data.email,
            telefone: data.telefone
        },
        include: {
            unidades: {
                include: {
                    historicoDeConsumoEmKWH: true
                }
            }
        }
    });
}
export async function deletar(id) {
    return prisma.lead.delete({
        where: { id },
        include: {
            unidades: {
                include: {
                    historicoDeConsumoEmKWH: true
                }
            }
        }
    });
}
//# sourceMappingURL=simulacao.service.js.map