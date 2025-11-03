import { Router } from "express";
import { PlanoController } from "../controllers/PlanoController";

const router = Router();
const planoController = new PlanoController();

router.post("/planos", (req, res) => planoController.criar(req, res));
router.get("/planos", (req, res) => planoController.listar(req, res));
router.get("/planos/:id", (req, res) => planoController.buscarPorId(req, res));
router.put("/planos/:id", (req, res) => planoController.atualizar(req, res));
router.delete("/planos/:id", (req, res) => planoController.deletar(req, res));

export default router;