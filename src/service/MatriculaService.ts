import { Matricula } from "../models/Matricula";
import { MatriculaRepository } from "../repositories/MatriculaRepository";
import { AlunoRepository } from "../repositories/AlunoRepository";
import { PlanoRepository } from "../repositories/PlanoRepository";

export class MatriculaService {
  private matriculaRepository: MatriculaRepository;
  private alunoRepository: AlunoRepository;
  private planoRepository: PlanoRepository;

  constructor() {
    this.matriculaRepository = new MatriculaRepository();
    this.alunoRepository = new AlunoRepository();
    this.planoRepository = new PlanoRepository();
  }

  async criarMatricula(dados: {
    alunoId: string;
    planoId: string;
    dataInicio: Date;
    mesesDuracao: number;
    valorPago: number;
    formaPagamento: 'dinheiro' | 'cartao_credito' | 'cartao_debito' | 'pix' | 'boleto';
  }) {
    // Verifica se aluno existe
    const aluno = await this.alunoRepository.findById(dados.alunoId);
    if (!aluno) throw new Error("Aluno não encontrado");

    // Verifica se plano existe
    const plano = await this.planoRepository.findById(dados.planoId);
    if (!plano) throw new Error("Plano não encontrado");

    const matricula = Matricula.create(
      dados.alunoId,
      dados.planoId,
      dados.dataInicio,
      dados.mesesDuracao,
      dados.valorPago,
      dados.formaPagamento
    );

    await this.matriculaRepository.save(matricula);
    return matricula;
  }

  async listarMatriculas() {
    return await this.matriculaRepository.findAll();
  }

  async listarMatriculasAtivas() {
    return await this.matriculaRepository.findAtivas();
  }

  async buscarMatriculasPorAluno(alunoId: string) {
    return await this.matriculaRepository.findByAlunoId(alunoId);
  }

  async cancelarMatricula(id: string) {
    await this.matriculaRepository.update(id, { status: 'cancelada' });
  }
}