import bcrypt from "bcryptjs";
import { prisma } from "../src/config/prisma.js";

// 1. Secretários (upsert pelo email; senha hasheada com bcryptjs)
const senhaPadraoHash = await bcrypt.hash("Academia@2026", 10);

const secretariosData = [
  {
    nome: "Mariana Oliveira",
    cpf: "00100200304",
    telefone: "83990010001",
    email: "mariana.secretaria@academia.com",
    senha: senhaPadraoHash,
  },
  {
    nome: "Rafael Azevedo",
    cpf: "00200300405",
    telefone: "83990020002",
    email: "rafael.admin@academia.com",
    senha: senhaPadraoHash,
  },
];

for (const secretario of secretariosData) {
  await prisma.secretario.upsert({
    where: { email: secretario.email },
    update: {
      nome: secretario.nome,
      cpf: secretario.cpf,
      telefone: secretario.telefone,
    },
    create: secretario,
  });
}

// 2. Instrutores (upsert pelo cpf; usa 'especialidade')
const instrutoresData = [
  {
    nome: "Thiago Andrade",
    cpf: "10120230340",
    especialidade: "Jiu-Jitsu",
  },
  {
    nome: "Renan Carvalho",
    cpf: "20230340450",
    especialidade: "Judô",
  },
  {
    nome: "Thiago Mendes",
    cpf: "30340450560",
    especialidade: "Muay Thai",
  },
  {
    nome: "Beatriz Vasconcelos",
    cpf: "40450560670",
    especialidade: "Karate",
  },
];

const instrutoresPorCpf = new Map<string, number>();
for (const instrutor of instrutoresData) {
  const salvo = await prisma.instrutor.upsert({
    where: { cpf: instrutor.cpf },
    update: {
      nome: instrutor.nome,
      especialidade: instrutor.especialidade,
    },
    create: instrutor,
  });
  instrutoresPorCpf.set(salvo.cpf, salvo.id);
}

// 3. Alunos (upsert pelo cpf; inclui 'telefone' e remove 'ativo')
const alunosData = [
  {
    nome: "Ana Beatriz Costa",
    cpf: "11122233344",
    telefone: "83991112233",
    email: "ana.costa@email.com",
  },
  {
    nome: "Bruno Henrique Alves",
    cpf: "22233344455",
    telefone: "83992223344",
    email: "bruno.alves@email.com",
  },
  {
    nome: "Camila Ferreira Souza",
    cpf: "33344455566",
    telefone: "83993334455",
    email: "camila.souza@email.com",
  },
  {
    nome: "Diego Martins Pereira",
    cpf: "44455566677",
    telefone: "83994445566",
    email: "diego.pereira@email.com",
  },
  {
    nome: "Eduarda Silva Gomes",
    cpf: "55566677788",
    telefone: "83995556677",
    email: "eduarda.gomes@email.com",
  },
  {
    nome: "Felipe Nogueira Ramos",
    cpf: "66677788899",
    telefone: "83996667788",
    email: "felipe.ramos@email.com",
  },
  {
    nome: "Gabriela Duarte Melo",
    cpf: "77788899900",
    telefone: "83997778899",
    email: "gabriela.melo@email.com",
  },
  {
    nome: "Henrique Castro diasSemana",
    cpf: "88899900011",
    telefone: "83998889900",
    email: "henrique.diasSemana@email.com",
  },
];

const alunosPorCpf = new Map<string, number>();
for (const aluno of alunosData) {
  const emailNormalizado = aluno.email.toLowerCase();
  const salvo = await prisma.aluno.upsert({
    where: { cpf: aluno.cpf },
    update: {
      nome: aluno.nome,
      telefone: aluno.telefone,
      email: emailNormalizado,
    },
    create: {
      nome: aluno.nome,
      cpf: aluno.cpf,
      telefone: aluno.telefone,
      email: emailNormalizado,
    },
  });
  alunosPorCpf.set(salvo.cpf, salvo.id);
}

// 4. Turmas (sem 'nome'; vinculadas ao instrutor pelo CPF)
const turmasData = [
  {
    modalidade: "Jiu-Jitsu",
    diasSemana: "SEG,QUA,SEX",
    horario: "19:00",
    cpfInstrutor: "10120230340",
  },
  {
    modalidade: "Judô",
    diasSemana: "TER,QUI",
    horario: "18:00",
    cpfInstrutor: "20230340450",
  },
  {
    modalidade: "Muay Thai",
    diasSemana: "SEG,QUA,SEX",
    horario: "07:00",
    cpfInstrutor: "30340450560",
  },
  {
    modalidade: "Karate",
    diasSemana: "TER,QUI",
    horario: "16:30",
    cpfInstrutor: "40450560670",
  },
];

const turmasPorChave = new Map<string, number>();
let turmasCriadas = 0;

for (const turma of turmasData) {
  const instrutorId = instrutoresPorCpf.get(turma.cpfInstrutor)!;
  const chave = `${turma.modalidade}|${turma.diasSemana}|${turma.horario}`;

  let existente = await prisma.turma.findFirst({
    where: {
      modalidade: turma.modalidade,
      diasSemana: turma.diasSemana,
      horario: turma.horario,
      instrutorId,
    },
  });

  if (!existente) {
    existente = await prisma.turma.create({
      data: {
        modalidade: turma.modalidade,
        diasSemana: turma.diasSemana,
        horario: turma.horario,
        instrutorId,
      },
    });
    turmasCriadas++;
  }

  turmasPorChave.set(chave, existente.id);
}

// 5. Presenças (vinculadas à turma e ao aluno)
const presencasData = [
  {
    data: "23/11/2026",
    chaveTurma: "Jiu-Jitsu|SEG,QUA,SEX|19:00",
    cpfAluno: "11122233344",
    presente: true,
  },
  {
    data: "23/11/2026",
    chaveTurma: "Jiu-Jitsu|SEG,QUA,SEX|19:00",
    cpfAluno: "22233344455",
    presente: true,
  },
  {
    data: "23/11/2026",
    chaveTurma: "Muay Thai|SEG,QUA,SEX|07:00",
    cpfAluno: "33344455566",
    presente: true,
  },
  {
    data: "24/11/2026",
    chaveTurma: "Judô|TER,QUI|18:00",
    cpfAluno: "44455566677",
    presente: true,
  },
  {
    data: "24/11/2026",
    chaveTurma: "Karate|TER,QUI|16:30",
    cpfAluno: "55566677788",
    presente: false,
  },
  {
    data: "25/11/2026",
    chaveTurma: "Jiu-Jitsu|SEG,QUA,SEX|19:00",
    cpfAluno: "66677788899",
    presente: true,
  },
  {
    data: "25/11/2026",
    chaveTurma: "Jiu-Jitsu|SEG,QUA,SEX|19:00",
    cpfAluno: "77788899900",
    presente: true,
  },
  {
    data: "25/11/2026",
    chaveTurma: "Muay Thai|SEG,QUA,SEX|07:00",
    cpfAluno: "11122233344",
    presente: true,
  },
];

let presencasCriadas = 0;
for (const presenca of presencasData) {
  const turmaId = turmasPorChave.get(presenca.chaveTurma)!;
  const alunoId = alunosPorCpf.get(presenca.cpfAluno)!;

  const existente = await prisma.presenca.findFirst({
    where: {
      data: presenca.data,
      turmaId,
      alunoId,
    },
  });

  if (!existente) {
    await prisma.presenca.create({
      data: {
        data: presenca.data,
        turmaId,
        alunoId,
        presente: presenca.presente,
      },
    });
    presencasCriadas++;
  }
}

console.log(
  `Seed concluído: ${secretariosData.length} secretários, ${instrutoresData.length} instrutores, ${alunosData.length} alunos, ${turmasData.length} turmas (${turmasCriadas} novas) e ${presencasData.length} presenças (${presencasCriadas} novas).`,
);

await prisma.$disconnect();