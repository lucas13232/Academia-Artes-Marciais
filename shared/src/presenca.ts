import { z } from "zod";
import type { Aluno } from "./aluno.js"
import type { Turma } from "./turma.js"


export const presencaSchema = z.object({
    data: z
        .string({ error: "A data da consulta é obrigatória" })
        .regex(
        /^\d{2}\/\d{2}\/\d{4}$/,
        "A data deve estar no formato DD/MM/AAAA (exemplo: 15/10/2026)"
        )
        .meta({ example: "15/10/2026", description: "Data no formato DD/MM/AAAA" }),

    presente: z
        .boolean({ error: "Informe se o aluno está presente" }),
    
    observacao: z
        .preprocess(
        (valor) => (valor === "" || valor === undefined ? null : valor),
        z.string().max(100, "No máximo 100 caracteres").nullable(),
        )
        .meta({ example: "Chegou atrazado" }),

    turmaId: z
        .number({ error: "O ID do turma é obrigatório" })
        .int("O ID do turma deve ser um número inteiro")
        .positive("O ID do turma deve ser maior que zero")
        .meta({ example: 1 }),

    alunoId: z
        .number({ error: "O ID do aluno é obrigatório" })
        .int("O ID do aluno deve ser um número inteiro")
        .positive("O ID do aluno deve ser maior que zero")
        .meta({ example: 2 }),

  
});

export type PresencaInput = z.infer<typeof presencaSchema>;

// Formato que a API devolve: a presenca já vem com o turma e o aluno dentro
export type Presenca = PresencaInput & { id: number; turma: Turma; aluno: Aluno};

// Schema para os filtros opcionais de presenca na listagem
export const presencaFiltroSchema = z.object({
  turmaId: z.coerce.number().optional().meta({ example: 1 }),
  alunoId: z.coerce.number().optional().meta({ example: 2 }),
  data: z.string().optional().meta({ example: "15/10/2026" }),
});

export type presencaFiltroInput = z.infer<typeof presencaFiltroSchema>;