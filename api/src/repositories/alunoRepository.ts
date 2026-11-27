import { prisma } from "../config/prisma.js";
import type { AlunoInput } from "@academia/shared/src/aluno.js";

export async function findAll() {
  return await prisma.aluno.findMany();
  //SELECT * FROM alunos;
}

export async function findById(id: number) {
  return await prisma.aluno.findUnique({ where: { id } });
  //SELECT * FROM alunos WHERE id = ?;
}

export async function findByCpf(cpf: string) {
  return await prisma.aluno.findUnique({ where: { cpf } });
  //SELECT * FROM alunos WHERE cpf = ?;
}

export async function findByEmail(email: string) {
  return await prisma.aluno.findUnique({ where: { email } });
  //SELECT * FROM alunos WHERE email = ?;
}

export async function create(data: AlunoInput) {
  return await prisma.aluno.create({ data });
  //INSERT INTO alunos (nome, cpf, telefone) VALUES (?, ?, ?);
}

export async function update(id: number, data: AlunoInput) {
  return await prisma.aluno.update({ where: { id }, data });
  //UPDATE alunos SET nome = ?, cpf = ?, telefone = ? WHERE id = ?;
}

export async function remove(id: number) {
  return await prisma.aluno.delete({ where: { id } });
  //DELETE FROM alunos WHERE id = ?;
}