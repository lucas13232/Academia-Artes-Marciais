import { z } from "zod";

export const instrutorSchema =  z.object({

    nome:z
        .string({ error: "O nome é obrigatório" })
        .min(3, "O nome deve ter pelo menos 3 caracteres")
        .max(100, "O nome deve ter no máximo 100 caracteres")
        .meta({ example: "Ana Souza" }),

    cpf:z
        .string({ error: "O CPF é obrigatório" })
        .regex(/^\d{11}$/, "O CPF deve conter exatamente 11 números (apenas dígitos)")
        .meta({ example: "98765432100" }),

    especialidade:z
        .string({ error: "A especialidade é obrigatória" })
        .min(3, "A especialidade deve ter pelo menos 3 caracteres")
        .max(60, "A especialidade deve ter no máximo 60 caracteres")
        .meta({ example: "Judô" }),
})

export type InstrutorInput = z.infer<typeof instrutorSchema>

export type Instrutor = InstrutorInput & { id: number}