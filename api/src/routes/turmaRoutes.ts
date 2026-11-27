import Router from "express";
import * as controller from "../controllers/turmaController.js";
import { validarBody } from "../middlewares/validarSchema.js";
import { turmaSchema } from "@academia/shared/src/turma.js";

const router = Router();

router.get("/turmas", controller.listar);
router.get("/turmas/:id", controller.buscarPorId);
router.post("/turmas", validarBody(turmaSchema), controller.cadastrar);
router.put("/turmas/:id", validarBody(turmaSchema), controller.atualizar);
router.delete("/turmas/:id", controller.deletar);

export default router;