import type { Request, Response } from "express";
import * as service from "../services/presencaService.js";
import type { PresencaInput } from "@academia/shared/src/presenca.js";

export async function listar(req: Request, res: Response) {
  const presencas = await service.listarPresencas();
  return res.json(presencas);
}

export async function buscarPorId(req: Request, res: Response) {
  const id: number = Number(req.params.id);
  const presenca = await service.encontrarUmaPresencaId(id);
  if (!presenca) {
    return res.status(404).json({ mensagem: "Presenca não encontrado" });
  }
  return res.json(presenca);
}

export async function listarPresencasAluno(req: Request, res: Response) {
  const id: number = Number(req.params.id);
  const presenca = await service.listarPresencasAluno(id);
  if (!presenca) {
    return res.status(404).json({ mensagem: "Nenhuma presença foi encontrada" });
  }
  return res.json(presenca);
}

export async function cadastrar(req: Request, res: Response) {
  const dados: PresencaInput = req.body;
  const presenca = await service.criarPresenca(dados);
  return res.status(201).json(presenca);
}

export async function atualizar(req: Request, res: Response) {
  const id: number = Number(req.params.id);
  const dados: PresencaInput = req.body;
  const presenca = await service.atualizarPresenca(id, dados);
  return res.json(presenca);
}

export async function deletar(req: Request, res: Response) {
  const id: number = Number(req.params.id);
  await service.deletarPresenca(id);
  return res.status(204).send();
}