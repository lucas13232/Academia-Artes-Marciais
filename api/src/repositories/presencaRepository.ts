import { prisma } from "../config/prisma.js";
import type { PresencaInput } from "@academia/shared/src/presenca.js";

export async function findAll() {
  return await prisma.presenca.findMany({
    include: {
      anluno: true,
      turma: true,
    },
    orderBy: {
      id: "asc",
    },    
  });
  //SELECT * FROM presencas;
}

export async function findmany(alunoId: number) {
  return await prisma.presenca.findMany({
    where: {alunoId},
    include: {
      anluno: true,
      turma: true,
    },
    orderBy: {
      id: "asc",
    },    
  });
  //SELECT * FROM presencas where alunoId;
}

export async function findById(id: number) {
  return await prisma.presenca.findUnique({ 
    where: { id },
    include: {
        aluno: true,
        turma: true,
    }
  });
  //SELECT * FROM presencas WHERE id = ?;
}


export async function create(data: PresencaInput) {
  return await prisma.presenca.create({ 
    data,
    include: {
        aluno: true,
        turma: true,
    }
  });
  
}

export async function update(id: number, data: PresencaInput) {
  return await prisma.presenca.update({ 
    where: { id },
    data,
    include: {
      aluno: true,
      turma: true,
    },
  });
  
}

export async function remove(id: number) {
  return await prisma.presenca.delete({ where: { id } });
 
}