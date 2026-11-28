import { z } from "zod";
import type { Instrutor } from "./instrutor.js"
import type { Aluno } from "./aluno.js";


export const turmaSchema = z.object({
    horario: z
        .string({ error: "Digite um horário válido" })
        .trim()
        .regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Informe um horário válido no formato HH:MM")
        .meta({ example: "19:00" }),


    modalidade: z
        .string({ error: "A modalidade é obrigatória" })
        .min(3, "A modalidade deve ter pelo menos 3 caracteres")
        .max(60, "A modalidade deve ter no máximo 60 caracteres")
        .meta({ example: "Judô" }),
    
    diasSemana: z
        .array(z.enum(["SEG", "TER", "QUA", "QUI", "SEX", "SAB"]))
        .min(1, "Selecione pelo menos um dia da semana")
        .meta({ example: ["SEG", "QUA"] })
        .transform((dias) => dias.join(",")),

    instrutorId: z
        .number({ error: "O ID do instrutor é obrigatório" })
        .int("O ID do instrutor deve ser um número inteiro")
        .positive("O ID do instrutor deve ser maior que zero")
        .meta({ example: 1 }),

    alunoIds: z
        .array(z.number().int().positive())
        .min(1, "Selecione pelo menos um aluno"),

  
});

export type TurmaInput = z.input<typeof turmaSchema>;
export type TurmaOutput = z.output<typeof turmaSchema>;

// Formato que a API devolve: a Turma já vem com o instrutor e o aluno dentro
export type Turma = TurmaInput & { id: number; instrutor: Instrutor; alunos: Aluno[]};

// Schema para os filtros opcionais de Turma na listagem
export const turmaFiltroSchema = z.object({
  instrutorId: z.coerce.number().optional().meta({ example: 1 }),
  modalidade: z.string().optional().meta({ example: "Judô" }),
  horario: z.string().optional().meta({ example: "19:00" }),
  diaSemana: z.enum(["SEG", "TER", "QUA", "QUI", "SEX", "SAB"]).optional().meta({ example: "SEG" }),
});

export type TurmaFiltroInput = z.infer<typeof turmaFiltroSchema>;