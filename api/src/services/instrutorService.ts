import * as instrutorRepository from "../repositories/instrutorRepository.js";
import type { Instrutor } from "@prisma/client";
import type { InstrutorInput } from "@academia/shared/src/instrutor.js";

export async function listarInstrutors(): Promise<Instrutor[]> {
  return await instrutorRepository.findAll();
}

export async function encontrarUmInstrutor(id: number): Promise<Instrutor | null> {
  return await instrutorRepository.findById(id);
}

export async function criarInstrutor(dados: InstrutorInput): Promise<Instrutor> {
  if (!dados.nome || !dados.cpf) {
    throw new Error("Campos obrigatórios ausentes: nome e cpf.");
  }

  const existente = await instrutorRepository.findByCpf(dados.cpf);
  if (existente) {
    throw new Error("Já existe um Instrutor cadastrado com este CPF.");
  }

  return await instrutorRepository.create(dados);
}

export async function atualizarInstrutor(
  id: number,
  dados: InstrutorInput,
): Promise<Instrutor> {
  const existentePorId = await instrutorRepository.findById(id);
  if (!existentePorId) {
    throw new Error("Instrutor não encontrado.");
  }

  if (dados.cpf) {
    const existentePorCpf = await instrutorRepository.findByCpf(dados.cpf);
    if (existentePorCpf && existentePorCpf.id !== id) {
      throw new Error("Já existe um instrutor cadastrado com este CPF.");
    }
  }

  return await instrutorRepository.update(id, dados);
}

export async function deletarInstrutor(id: number): Promise<void> {
  const existente = await instrutorRepository.findById(id);
  if (!existente) {
    throw new Error("Instrutor não encontrado.");
  }

  await instrutorRepository.remove(id);
}