import { prisma } from "../config/prisma.js";

export async function findAll() {
  return await prisma.turma.findMany({
    include: {
      instrutor: true,
    },
    orderBy: {
      id: "asc",
    },
  });

}

export async function findById(id: number) {
  return await prisma.turma.findUnique({
    where: { id },
    include: {
      instrutor: true,
    },
  });

}


export async function create(data: {
  diasSemana: string;
  horario: string;
  modalidade: string;
  instrutorId: number;

}) {
  return await prisma.turma.create({
    data,
    include: {
      instrutor: true,
    },
  });

}

export async function update(
  id: number,
  data: {
    diasSemana: string;
    horario: string;
    modalidade:string;
    instrutorId: number;
  },
) {
  return await prisma.turma.update({
    where: { id },
    data,
    include: {
      instrutor: true,
    },
  });

}

export async function remove(id: number) {
  return await prisma.turma.delete({
    where: { id },
  });
 
}