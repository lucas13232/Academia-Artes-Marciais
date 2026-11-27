import { prisma } from "../config/prisma.js";
import type { InstrutorInput } from "@academia/shared/src/instrutor.js";

export async function findAll() {
  return await prisma.instrutor.findMany();
  //SELECT * FROM instrutors;
}

export async function findById(id: number) {
  return await prisma.instrutor.findUnique({ where: { id } });
  //SELECT * FROM instrutors WHERE id = ?;
}

export async function findByCpf(cpf: string) {
  return await prisma.instrutor.findUnique({ where: { cpf } });
  //SELECT * FROM instrutors WHERE cpf = ?;
}


export async function create(data: InstrutorInput) {
  return await prisma.instrutor.create({ data });
  //INSERT INTO instrutors (nome, cpf, telefone) VALUES (?, ?, ?);
}

export async function update(id: number, data: InstrutorInput) {
  return await prisma.instrutor.update({ where: { id }, data });
  //UPDATE instrutors SET nome = ?, cpf = ?, telefone = ? WHERE id = ?;
}

export async function remove(id: number) {
  return await prisma.instrutor.delete({ where: { id } });
  //DELETE FROM instrutors WHERE id = ?;
}