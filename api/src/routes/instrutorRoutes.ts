import Router from "express";
import * as controller from "../controllers/instrutorController.js";
import { validarBody } from "../middlewares/validarSchema.js";
import { instrutorSchema } from "@academia/shared/src/instrutor.js";

const router = Router();

router.get("/instrutores", controller.listar);
router.get("/instrutores/:id", controller.buscarPorId);
router.post("/instrutores", validarBody(instrutorSchema), controller.cadastrar);
router.put("/instrutores/:id", validarBody(instrutorSchema), controller.atualizar);
router.delete("/instrutores/:id", controller.deletar);

export default router;