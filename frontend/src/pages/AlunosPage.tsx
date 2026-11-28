import { useEffect, useState } from "react";
import { Alert, Table, Title, Group, Button, ActionIcon,} from "@mantine/core";
import { IconPencil, IconTrash } from "@tabler/icons-react";
import type { Aluno } from "@academia/shared/src/aluno.ts";
import { listarAlunos, removerAluno } from "../services/api.ts";
import { AlunoModal } from "../components/AlunotModal.tsx";

export function AlunosPage() {
  const [alunos, setAlunos] = useState<Aluno[]>([]);
  const [erro, setErro] = useState("");
  const [modalAberto, setModalAberto] = useState(false);
 
  const [emEdicao, setEmEdicao] = useState<Aluno | null>(null);
  
  
  

  async function buscarAlunos() {
    setErro("");
    try {
      setAlunos(await listarAlunos());
    } catch {
      setErro("Não foi possível buscar os alunos na API");
    }
  }

  useEffect(() => {
    buscarAlunos();
  }, []); // executa uma única vez, quando a tela aparece

  function abrirNova() {
      setEmEdicao(null); //não estou editando uma aluno mas criando do zero
      setModalAberto(true);
    }
  function abrirEdicao(aluno: Aluno) {
      setEmEdicao(aluno); //aluno já existe, então vamos editar
      setModalAberto(true);
    }
  
    async function remover(aluno: Aluno) {
      // confirm() é do navegador: mostra a pergunta com OK e Cancelar
      const pergunta = `Remover a aluno de ${aluno.nome}?`;
      if (!confirm(pergunta)) return;
      try {
        await removerAluno(aluno.id);
        await buscarAlunos();
      } catch {
        setErro("Não foi possível remover a aluno");
      }
    }

  return (
    <>
      <Group justify="space-between" align="end" mb="xl">
              <Title order={1}>Alunos</Title>
              <Button onClick={abrirNova}>Novo Aluno</Button>
            </Group>
            {erro && (
              <Alert color="red" mb="md">
                {erro}
              </Alert>
            )}
            
      <Table.ScrollContainer minWidth={560}>
        <Table bg="white" highlightOnHover verticalSpacing="sm">
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Nome</Table.Th>
              <Table.Th>CPF</Table.Th>
              <Table.Th>Telefone</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {alunos.map((aluno) => (
              <Table.Tr key={aluno.id}>
                <Table.Td>{aluno.nome}</Table.Td>
                <Table.Td>{aluno.cpf}</Table.Td>
                <Table.Td>{aluno.telefone}</Table.Td>
                <Table.Td>
                  <Group gap={4} justify="flex-end" wrap="nowrap">
                    <ActionIcon
                      variant="subtle"
                      color="gray"
                      aria-label="Editar"
                      onClick={() => abrirEdicao(aluno)}
                    >
                      <IconPencil size={18} />
                    </ActionIcon>
                    <ActionIcon
                      variant="subtle"
                      color="red"
                      aria-label="Remover"
                      onClick={() => remover(aluno)}
                    >
                      <IconTrash size={18} />
                    </ActionIcon>
                  </Group>
                </Table.Td>
              </Table.Tr>
            ))}
          </Table.Tbody>
        </Table>
      </Table.ScrollContainer>
      <AlunoModal
        aberto={modalAberto}
        aluno={emEdicao}
        onFechar={() => setModalAberto(false)}
        onSalvo={buscarAlunos}
      />
    </>
  );
}