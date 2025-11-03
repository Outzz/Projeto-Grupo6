import { PrismaClient } from "@prisma/client";
import { Matricula } from "../models/Matricula";

export class MatriculaRepository {
  private prisma: PrismaClient;

  constructor() {
    this.prisma = new PrismaClient();
  }

  async save(matricula: Matricula): Promise<void> {
    await this.prisma.matricula.create({
      data: {
        id: matricula.getId(),
        alunoId: matricula.getAlunoId(),
        planoId: matricula.getPlanoId(),
        dataInicio: matricula.getDataInicio(),
        dataFim: matricula.getDataFim(),
        valorPago: matricula.getValorPago(),
        formaPagamento: matricula.getFormaPagamento(),
        status: matricula.getStatus()
      }
    });
  }

  async findAll(): Promise<any[]> {
    return await this.prisma.matricula.findMany({
      include: {
        aluno: true,
        plano: true
      },
      orderBy: { dataInicio: 'desc' }
    });
  }

  async findByAlunoId(alunoId: string): Promise<any[]> {
    return await this.prisma.matricula.findMany({
      where: { alunoId },
      include: { plano: true },
      orderBy: { dataInicio: 'desc' }
    });
  }

  async findAtivas(): Promise<any[]> {
    return await this.prisma.matricula.findMany({
      where: { status: 'ativa' },
      include: {
        aluno: true,
        plano: true
      }
    });
  }

  async update(id: string, data: any): Promise<void> {
    await this.prisma.matricula.update({
      where: { id },
      data
    });
  }
}