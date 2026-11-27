import type { Request, Response } from "express";
import * as service from "../services/instrutorService.js";
import type { InstrutorInput } from "@academia/shared/src/instrutor.js";

export async function listar(req: Request, res: Response) {
  const instrutors = await service.listarInstrutors();
  return res.json(instrutors);
}

export async function buscarPorId(req: Request, res: Response) {
  const id: number = Number(req.params.id);
  const instrutor = await service.encontrarUmInstrutor(id);
  if (!instrutor) {
    return res.status(404).json({ mensagem: "Instrutor não encontrado" });
  }
  return res.json(instrutor);
}

export async function cadastrar(req: Request, res: Response) {
  const dados: InstrutorInput = req.body;
  const instrutor = await service.criarInstrutor(dados);
  return res.status(201).json(instrutor);
}

export async function atualizar(req: Request, res: Response) {
  const id: number = Number(req.params.id);
  const dados: InstrutorInput = req.body;
  const instrutor = await service.atualizarInstrutor(id, dados);
  return res.json(instrutor);
}

export async function deletar(req: Request, res: Response) {
  const id: number = Number(req.params.id);
  await service.deletarInstrutor(id);
  return res.status(204).send();
}