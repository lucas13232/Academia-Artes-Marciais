import { z } from "zod";

// .meta() é do próprio Zod: o swagger da API lê o example daqui,
// sem que este pacote dependa de nada do backend.
export const alunoSchema = z.object({
  nome: z
    .string({ error: "O nome é obrigatório" })
    .min(3, "O nome deve ter pelo menos 3 caracteres")
    .max(100, "O nome deve ter no máximo 100 caracteres")
    .meta({ example: "Maria Oliveira" }),

  cpf: z
    .string({ error: "O CPF é obrigatório" })
    .regex(/^\d{11}$/, "O CPF deve conter exatamente 11 números (apenas dígitos)")
    .meta({ example: "12345678901" }),

  telefone: z
    .string({ error: "O telefone é obrigatório" })
    .min(10, "O telefone deve ter pelo menos 10 dígitos")
    .max(15, "O telefone deve ter no máximo 15 dígitos")
    .meta({ example: "79999998888" }),

  email: z
    .email("E-mail com formato inválido")
    .trim()
    .toLowerCase()
    .meta({ example: "maria@clinica.com" }),
});

export type AlunoInput = z.infer<typeof alunoSchema>

// Formato que a API devolve
export type Aluno = AlunoInput & { id: number}