import { Aluno } from "../models/Aluno";
import { AlunoRepository } from "../repositories/AlunoRepository";

export class AlunoService {
  private alunoRepository: AlunoRepository;

  constructor() {
    this.alunoRepository = new AlunoRepository();
  }

  async criarAluno(dados: {
    nome: string;
    email: string;
    telefone: string;
    cpf: string;
    senha: string;
    dataNascimento?: Date;
  }) {
    // Verifica se email já existe
    const alunoExistente = await this.alunoRepository.findByEmail(dados.email);
    if (alunoExistente) {
      throw new Error("Email já cadastrado");
    }

    const aluno = Aluno.create(
      dados.nome,
      dados.email,
      dados.telefone,
      dados.cpf,
      dados.senha,
      dados.dataNascimento
    );

    await this.alunoRepository.save(aluno);
    return aluno;
  }

  async listarAlunos() {
    return await this.alunoRepository.findAll();
  }

  async buscarAlunoPorId(id: string) {
    const aluno = await this.alunoRepository.findById(id);
    if (!aluno) throw new Error("Aluno não encontrado");
    return aluno;
  }

  async autenticar(email: string, senha: string) {
    const alunoData = await this.alunoRepository.findByEmail(email);
    if (!alunoData) throw new Error("Credenciais inválidas");

    const aluno = new Aluno(
      alunoData.id,
      alunoData.nome,
      alunoData.email,
      alunoData.telefone,
      alunoData.cpf,
      alunoData.senha,
      alunoData.dataNascimento
    );

    if (!aluno.verifyPassword(senha)) {
      throw new Error("Credenciais inválidas");
    }

    return aluno;
  }
}