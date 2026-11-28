# Sistema de Gerenciamento de Academia

Projeto desenvolvido como trabalho final da disciplina de **Programação Avançada para Web**.

O sistema tem como objetivo facilitar o gerenciamento de uma academia, permitindo o cadastro e a administração de alunos, instrutores e turmas.

## Tecnologias utilizadas

### Frontend
- **React** – Construção da interface do usuário.
- **TypeScript** – Tipagem estática e maior segurança no desenvolvimento.
- **Vite** – Ferramenta de desenvolvimento e build da aplicação.
- **Mantine** – Biblioteca de componentes para construção da interface.

### Backend
- **Node.js** – Ambiente de execução do backend.
- **Express** – Framework para desenvolvimento da API REST.
- **TypeScript** – Desenvolvimento do backend com tipagem estática.

### Banco de dados
- **PostgreSQL** – Sistema de gerenciamento do banco de dados.
- **Prisma ORM** – Mapeamento objeto-relacional e comunicação com o banco de dados.

### Validação e segurança
- **Zod** – Validação e definição de schemas para os dados.
- **bcryptjs** – Criptografia de senhas por meio de hash.

### Desenvolvimento e infraestrutura
- **tsx** – Execução de arquivos TypeScript durante o desenvolvimento.
- **Docker** – Containerização da aplicação.
- **Docker Compose** – Orquestração dos serviços e containers.

## Funcionalidades

- Cadastro e gerenciamento de alunos.
- Cadastro e gerenciamento de instrutores.
- Gerenciamento de turmas.
- Integração entre frontend e API.
- Persistência de dados utilizando PostgreSQL.

## Como executar o projeto

### 1. Clonar o repositório

```bash
git clone https://github.com/usuario/repositorio.git
cd repositorio
```

### 2. Instalar as dependências

Na pasta principal do projeto, execute:

```bash
npm install
```

### 3. Configurar as variáveis de ambiente

Crie um arquivo `.env` na pasta da API e configure a variável `DATABASE_URL` com os dados de conexão do PostgreSQL.

### 4. Configurar o banco de dados

Na pasta da API, execute:

```bash
npx prisma generate
npx prisma db push
```

### 5. Popular o banco de dados

Ainda na pasta da API, execute:

```bash
npx prisma db seed
```

### 6. Executar a aplicação

Inicie o backend e o frontend utilizando os scripts definidos nos respectivos arquivos `package.json`.

---

**Projeto acadêmico – 2026.**

Inicie o backend e o frontend utilizando os scripts definidos nos respectivos arquivos package.json.

Projeto acadêmico – 2026.
