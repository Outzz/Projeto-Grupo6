import { PrismaClient } from "@prisma/client";
import { Aluno } from "../models/Aluno";

export class AlunoRepository {
  private prisma: PrismaClient;

  constructor() {
    this.prisma = new PrismaClient();
  }

  async save(aluno: Aluno): Promise<void> {
    await this.prisma.aluno.create({
      data: {
        id: aluno.getId(),
        nome: aluno.getNome(),
        email: aluno.getEmail(),
        telefone: aluno.getTelefone(),
        cpf: aluno.getCpf(),
        senha: aluno['senha'], // acesso direto para senha hasheada
        dataNascimento: aluno.getDataNascimento()
      }
    });
  }

  async findAll(): Promise<any[]> {
    return await this.prisma.aluno.findMany({
      select: {
        id: true,
        nome: true,
        email: true,
        telefone: true,
        cpf: true,
        dataNascimento: true,
        createdAt: true
      }
    });
  }

  async findById(id: string): Promise<any | null> {
    return await this.prisma.aluno.findUnique({
      where: { id },
      include: {
        matriculas: {
          include: {
            plano: true
          }
        }
      }
    });
  }

  async findByEmail(email: string): Promise<any | null> {
    return await this.prisma.aluno.findUnique({
      where: { email }
    });
  }

  async update(id: string, data: any): Promise<void> {
    await this.prisma.aluno.update({
      where: { id },
      data
    });
  }

  async delete(id: string): Promise<void> {
    await this.prisma.aluno.delete({
      where: { id }
    });
  }
}