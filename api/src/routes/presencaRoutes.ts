import Router from "express";
import * as controller from "../controllers/presencaController.js";
import { validarBody } from "../middlewares/validarSchema.js";
import { presencaSchema } from "@academia/shared/src/presenca.js";

const router = Router();

router.get("/presencas", controller.listar);
router.get("/presencas/:id", controller.buscarPorId);
router.post("/presencas", validarBody(presencaSchema), controller.cadastrar);
router.put("/presencas/:id", validarBody(presencaSchema), controller.atualizar);
router.delete("/presencas/:id", controller.deletar);

export default router;