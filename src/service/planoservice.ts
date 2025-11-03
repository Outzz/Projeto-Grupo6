import { Plano } from "../models/Plano";
import { PlanoRepository } from "../repositories/PlanoRepository";

export class PlanoService {
  private planoRepository: PlanoRepository;

  constructor() {
    this.planoRepository = new PlanoRepository();
  }

  async criarPlano(dados: {
    nome: string;
    descricao: string;
    valor: number;
    duracao: string;
    beneficios: string[];
  }) {
    const plano = Plano.create(
      dados.nome,
      dados.descricao,
      dados.valor,
      dados.duracao,
      dados.beneficios
    );

    await this.planoRepository.save(plano);
    return plano;
  }

  async listarPlanos() {
    return await this.planoRepository.findAll();
  }

  async buscarPlanoPorId(id: string) {
    const plano = await this.planoRepository.findById(id);
    if (!plano) throw new Error("Plano não encontrado");
    return plano;
  }

  async atualizarPlano(id: string, dados: any) {
    await this.buscarPlanoPorId(id); // verifica se existe
    await this.planoRepository.update(id, dados);
  }

  async deletarPlano(id: string) {
    await this.buscarPlanoPorId(id); // verifica se existe
    await this.planoRepository.delete(id);
  }
}