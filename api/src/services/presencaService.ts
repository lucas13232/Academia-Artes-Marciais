import * as presencaRepository from "../repositories/presencaRepository.js";
import type { Presenca } from "@prisma/client";
import type { PresencaInput } from "@academia/shared/src/presenca.js";

export async function listarPresencas(): Promise<Presenca[]> {
  return await presencaRepository.findAll();
}

export async function encontrarUmaPresencaId(id: number): Promise<Presenca | null> {
  return await presencaRepository.findById(id);
}

export async function listarPresencasAluno(alunoId: number): Promise<Presenca[] | null> {
  return await presencaRepository.findmany(alunoId);
}

export async function criarPresenca(dados: PresencaInput): Promise<Presenca> {
  return await presencaRepository.create(dados);
}

export async function atualizarPresenca(
  id: number,
  dados: PresencaInput,
): Promise<Presenca> {
  const existentePorId = await presencaRepository.findById(id);
  if (!existentePorId) {
    throw new Error("Presença não encontrada.");
  }

  return await presencaRepository.update(id, dados);
}

export async function deletarPresenca(id: number): Promise<void> {
  const existente = await presencaRepository.findById(id);
  if (!existente) {
    throw new Error("Presenca não encontrado.");
  }

  await presencaRepository.remove(id);
}