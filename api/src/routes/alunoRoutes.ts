import Router from "express";
import * as controller from "../controllers/alunoController.js";
import { validarBody } from "../middlewares/validarSchema.js";
import { alunoSchema } from "@academia/shared/src/aluno.js";

const router = Router();

router.get("/alunos", controller.listar);
router.get("/alunos/:id", controller.buscarPorId);
router.post("/alunos", validarBody(alunoSchema), controller.cadastrar);
router.put("/alunos/:id", validarBody(alunoSchema), controller.atualizar);
router.delete("/alunos/:id", controller.deletar);

export default router;