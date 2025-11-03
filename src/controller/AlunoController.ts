import { Request, Response } from "express";
import { AlunoService } from "../services/AlunoService";

export class AlunoController {
  private alunoService: AlunoService;

  constructor() {
    this.alunoService = new AlunoService();
  }

  async criar(req: Request, res: Response) {
    try {
      const aluno = await this.alunoService.criarAluno(req.body);
      res.status(201).json({
        id: aluno.getId(),
        nome: aluno.getNome(),
        email: aluno.getEmail()
      });
    } catch (error: any) {
      res.status(400).json({ erro: error.message });
    }
  }

  async listar(req: Request, res: Response) {
    try {
      const alunos = await this.alunoService.listarAlunos();
      res.json(alunos);
    } catch (error: any) {
      res.status(500).json({ erro: error.message });
    }
  }

  async buscarPorId(req: Request, res: Response) {
    try {
      const aluno = await this.alunoService.buscarAlunoPorId(req.params.id);
      res.json(aluno);
    } catch (error: any) {
      res.status(404).json({ erro: error.message });
    }
  }

  async login(req: Request, res: Response) {
    try {
      const { email, senha } = req.body;
      const aluno = await this.alunoService.autenticar(email, senha);
      res.json({
        id: aluno.getId(),
        nome: aluno.getNome(),
        email: aluno.getEmail()
      });
    } catch (error: any) {
      res.status(401).json({ erro: error.message });
    }
  }
}