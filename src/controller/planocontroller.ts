import { Request, Response } from "express";
import { PlanoService } from "../services/PlanoService";

export class PlanoController {
  private planoService: PlanoService;

  constructor() {
    this.planoService = new PlanoService();
  }

  async criar(req: Request, res: Response) {
    try {
      const plano = await this.planoService.criarPlano(req.body);
      res.status(201).json(plano);
    } catch (error: any) {
      res.status(400).json({ erro: error.message });
    }
  }

  async listar(req: Request, res: Response) {
    try {
      const planos = await this.planoService.listarPlanos();
      res.json(planos);
    } catch (error: any) {
      res.status(500).json({ erro: error.message });
    }
  }

  async buscarPorId(req: Request, res: Response) {
    try {
      const plano = await this.planoService.buscarPlanoPorId(req.params.id);
      res.json(plano);
    } catch (error: any) {
      res.status(404).json({ erro: error.message });
    }
  }

  async atualizar(req: Request, res: Response) {
    try {
      await this.planoService.atualizarPlano(req.params.id, req.body);
      res.json({ mensagem: "Plano atualizado com sucesso" });
    } catch (error: any) {
      res.status(400).json({ erro: error.message });
    }
  }

  async deletar(req: Request, res: Response) {
    try {
      await this.planoService.deletarPlano(req.params.id);
      res.json({ mensagem: "Plano deletado com sucesso" });
    } catch (error: any) {
      res.status(400).json({ erro: error.message });
    }
  }
}