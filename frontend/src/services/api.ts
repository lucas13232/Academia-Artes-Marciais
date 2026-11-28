import axios from "axios";
import type { Turma, TurmaOutput } from "@academia/shared/src/turma";
import type { Instrutor } from "@academia/shared/src/instrutor";
import type { Aluno, AlunoInput } from "@academia/shared/src/aluno";


// Todas as chamadas vão para a nossa API
const api = axios.create({
  baseURL: "http://localhost:3000",
});

export async function login(cpf: string, senha: string) {
  const resposta = await api.post("/auth/login", { cpf, senha });
  return resposta.data;
}

export async function cadastrarSecretario(
  nome: string,
  cpf: string,
  telefone: string,
  email: string,
  senha: string,
) {
  const resposta = await api.post("/secretarios", {
    nome,
    cpf,
    telefone,
    email,
    senha,
  });
  return resposta.data;
}
//------Aluno------
export async function listarAlunos(): Promise<Aluno[]> {
  const resposta = await api.get("/alunos");
  return resposta.data;
}

export async function removerAluno(id: number) {
  await api.delete(`/alunos/${id}`);
}

export async function cadastrarAluno(aluno: AlunoInput) {
  const resposta = await api.post("/alunos", aluno);
  return resposta.data;
}

export async function atualizarAluno(id: number, aluno: AlunoInput) {
  const resposta = await api.put(`/alunos/${id}`, aluno);
  return resposta.data;
}

//------Instrutor------
export async function listarInstrutores(): Promise<Instrutor[]> {
  const resposta = await api.get("/instrutores");
  return resposta.data;
}

//------Turma------
export async function listarTurmas(): Promise<Turma[]> {
  const resposta = await api.get("/turmas");
  return resposta.data;
}

export async function removerTurma(id: number) {
  await api.delete(`/turmas/${id}`);
}

export async function cadastrarTurma(turma: TurmaOutput) {
  const resposta = await api.post("/turmas", turma);
  return resposta.data;
}

export async function atualizarTurma(id: number, turma: TurmaOutput) {
  const resposta = await api.put(`/turmas/${id}`, turma);
  return resposta.data;
}