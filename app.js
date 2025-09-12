import express from "express";
import path from "path";
import logger from "./middleware/logger.js";
import tarefaRoutes from "./rotas/tarefaRoutes.js";

const app = express();

app.use(logger);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(path.resolve(), "public")));

app.use("/api/tarefas", tarefaRoutes);

export default app;
