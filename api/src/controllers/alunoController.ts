import type { Request, Response } from "express";
import * as service from "../services/alunoService.js";
import type { AlunoInput } from "@academia/shared/src/aluno.js";

export async function listar(req: Request, res: Response) {
  const alunos = await service.listarAlunos();
  return res.json(alunos);
}

export async function buscarPorId(req: Request, res: Response) {
  const id: number = Number(req.params.id);
  const aluno = await service.encontrarUmAluno(id);
  if (!aluno) {
    return res.status(404).json({ mensagem: "Aluno não encontrado" });
  }
  return res.json(aluno);
}

export async function cadastrar(req: Request, res: Response) {
  const dados: AlunoInput = req.body;
  const aluno = await service.criarAluno(dados);
  return res.status(201).json(aluno);
}

export async function atualizar(req: Request, res: Response) {
  const id: number = Number(req.params.id);
  const dados: AlunoInput = req.body;
  const aluno = await service.atualizarAluno(id, dados);
  return res.json(aluno);
}

export async function deletar(req: Request, res: Response) {
  const id: number = Number(req.params.id);
  await service.deletarAluno(id);
  return res.status(204).send();
}