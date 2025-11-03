import { Router } from "express";
import { AlunoController } from "../controllers/AlunoController";

const router = Router();
const alunoController = new AlunoController();

router.post("/alunos", (req, res) => alunoController.criar(req, res));
router.get("/alunos", (req, res) => alunoController.listar(req, res));
router.get("/alunos/:id", (req, res) => alunoController.buscarPorId(req, res));
router.post("/alunos/login", (req, res) => alunoController.login(req, res));

export default router;