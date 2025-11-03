import express from "express";
import cors from "cors";
import planoRoutes from "./routes/planoRoutes";
import alunoRoutes from "./routes/alunoRoutes";
import matriculaRoutes from "./routes/matriculaRoutes";

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Rotas
app.use("/api", planoRoutes);
app.use("/api", alunoRoutes);
app.use("/api", matriculaRoutes);

// Rota raiz
app.get("/", (req, res) => {
  res.json({ mensagem: "API Academia - Online" });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
});