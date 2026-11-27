import * as alunoRepository from "../repositories/alunoRepository.js";
import type { Aluno } from "@prisma/client";
import type { AlunoInput } from "@academia/shared/src/aluno.js";

export async function listarAlunos(): Promise<Aluno[]> {
  return await alunoRepository.findAll();
}

export async function encontrarUmAluno(id: number): Promise<Aluno | null> {
  return await alunoRepository.findById(id);
}

export async function criarAluno(dados: AlunoInput): Promise<Aluno> {

  const existente = await alunoRepository.findByCpf(dados.cpf);
  if (existente) {
    throw new Error("Já existe um aluno cadastrado com este CPF.");
  }

  return await alunoRepository.create(dados);
}

export async function atualizarAluno(
  id: number,
  dados: AlunoInput,
): Promise<Aluno> {
  const existentePorId = await alunoRepository.findById(id);
  if (!existentePorId) {
    throw new Error("Aluno não encontrado.");
  }

  if (dados.cpf) {
    const existentePorCpf = await alunoRepository.findByCpf(dados.cpf);
    if (existentePorCpf && existentePorCpf.id !== id) {
      throw new Error("Já existe um aluno cadastrado com este CPF.");
    }
  }

  return await alunoRepository.update(id, dados);
}

export async function deletarAluno(id: number): Promise<void> {
  const existente = await alunoRepository.findById(id);
  if (!existente) {
    throw new Error("Aluno não encontrado.");
  }

  await alunoRepository.remove(id);
}