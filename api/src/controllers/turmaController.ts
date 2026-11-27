import type { Request, Response } from "express";
import * as service from "../services/turmaService.js";
import type { TurmaInput } from "@academia/shared/src/turma.js";

export async function listar(req: Request, res: Response) {
  const turmas = await service.listarTurmas();
  return res.json(turmas);
}

export async function buscarPorId(req: Request, res: Response) {
  const id: number = Number(req.params.id);
  const turma = await service.encontrarUmTurma(id);
  if (!turma) {
    return res.status(404).json({ mensagem: "Turma não encontrado" });
  }
  return res.json(turma);
}

export async function cadastrar(req: Request, res: Response) {
  const dados: TurmaInput = req.body;
  const turma = await service.criarTurma(dados);
  return res.status(201).json(turma);
}

export async function atualizar(req: Request, res: Response) {
  const id: number = Number(req.params.id);
  const dados: TurmaInput = req.body;
  const turma = await service.atualizarTurma(id, dados);
  return res.json(turma);
}

export async function deletar(req: Request, res: Response) {
  const id: number = Number(req.params.id);
  await service.deletarTurma(id);
  return res.status(204).send();
}