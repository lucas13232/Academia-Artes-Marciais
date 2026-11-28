import * as TurmaRepository from "../repositories/turmaRepository.js";
import * as instrutorService from "./instrutorService.js";
import type { Turma } from "@prisma/client";
import type { TurmaOutput } from "@academia/shared/src/turma.js";

// Regra de Negócio: Limite máximo de alunos atendidos por turno

export async function listarTurmas(): Promise<Turma[]> {
  return await TurmaRepository.findAll();
}

export async function encontrarUmaTurma(
  id: number,
): Promise<Turma | null> {
  return await TurmaRepository.findById(id);
}

export async function criarTurma(dados: TurmaOutput): Promise<Turma> {

  // Validar existência do Instrutor via instrutorService
  const instrutor = await instrutorService.encontrarUmInstrutor(Number(dados.instrutorId));
  if (!instrutor) {
    throw new Error(`Instrutor com ID ${dados.instrutorId} não encontrado.`);
  }

  return await TurmaRepository.create({
    horario: dados.horario,
    modalidade: dados.modalidade,
    diasSemana: dados.diasSemana,
    instrutorId: dados.instrutorId,
    alunoIds: dados.alunoIds,
  });
}

export async function atualizarTurma(
  id: number,
  dados: TurmaOutput,
): Promise<Turma> {
  const existente = await TurmaRepository.findById(id);
  if (!existente) {
    throw new Error("Turma não encontrada.");
  }

  const instrutorId = Number(dados.instrutorId);

  // Validar existência do Instrutor via instrutorService
  const instrutor = await instrutorService.encontrarUmInstrutor(instrutorId);
  if (!instrutor) {
    throw new Error(`Instrutor com ID ${instrutorId} não encontrado.`);
  }

  return await TurmaRepository.update(id, {
    diasSemana: dados.diasSemana,
    horario: dados.horario,
    modalidade: dados.modalidade,
    instrutorId: dados.instrutorId,
    alunoIds: dados.alunoIds,
  });
}

export async function deletarTurma(id: number): Promise<void> {
  const existente = await TurmaRepository.findById(id);
  if (!existente) {
    throw new Error("Turma não encontrada.");
  }

  await TurmaRepository.remove(id);
}