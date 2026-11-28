import { useEffect, useState } from "react";
import {
  ActionIcon,
  Alert,
  Button,
  Group,
  Table,
  TextInput,
  Title,
} from "@mantine/core";
import { IconPencil, IconTrash } from "@tabler/icons-react";
import type { Turma } from "@academia/shared/src/turma.ts";
import { listarTurmas, removerTurma } from "../services/api.ts";
import { TurmaModal } from "../components/TurmaModal.tsx";

export function TurmasPage() {
  const [turmas, setTurmas] = useState<Turma[]>([]);
  const [erro, setErro] = useState("");
  const [modalAberto, setModalAberto] = useState(false);
  // Qual Turma está sendo editada (null = nova Turma)
  const [emEdicao, setEmEdicao] = useState<Turma | null>(null);
  // O que foi digitado na busca
  const [busca, setBusca] = useState("");

  async function buscarTurmas() {
    setErro("");
    try {
      setTurmas(await listarTurmas());
    } catch {
      setErro("Não foi possível buscar as turmas na API");
    }
  }

  useEffect(() => {
    buscarTurmas();
  }, []); // executa uma única vez, quando a tela aparece

  function abrirNova() {
    setEmEdicao(null); //não estou editando uma Turma mas criando do zero
    setModalAberto(true);
  }

  function abrirEdicao(turma: Turma) {
    setEmEdicao(turma); //Turma já existe, então vamos editar
    setModalAberto(true);
  }

  async function remover(turma: Turma) {
    // confirm() é do navegador: mostra a pergunta com OK e Cancelar
    const pergunta = `Remover a turma de ${turma.instrutor.nome} em ${turma.diasSemana}?`;
    if (!confirm(pergunta)) return;
    try {
      await removerTurma(turma.id);
      await buscarTurmas();
    } catch {
      setErro("Não foi possível remover a turma");
    }
  }

  // Não é um estado novo: é calculado a cada desenho, a partir da lista e da busca
  const visiveis: Turma[] = turmas.filter(
    (turma) =>
      turma.instrutor.nome.toLowerCase().includes(busca.toLowerCase()) ||
      turma.modalidade.toLowerCase().includes(busca.toLowerCase()) ||
      turma.horario.toLowerCase().includes(busca.toLowerCase()),
  );

  return (
    <>
      <Group justify="space-between" align="end" mb="xl">
        <Title order={1}>Turmas</Title>
        <Button onClick={abrirNova}>Nova Turma</Button>
      </Group>
      {erro && (
        <Alert color="red" mb="md">
          {erro}
        </Alert>
      )}
      <TextInput
        label="Buscar"
        placeholder="Nome do instrutor ou modalidade"
        value={busca}
        onChange={(evento) => setBusca(evento.target.value)}
        mb="md"
        maw={360}
      />
      <Table.ScrollContainer minWidth={560}>
        <Table bg="white" highlightOnHover verticalSpacing="sm">
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Dias da semana</Table.Th>
              <Table.Th>Horario</Table.Th>
              <Table.Th>Instrutor</Table.Th>
              <Table.Th>Modalidade</Table.Th>
              <Table.Th></Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {visiveis.map((turma) => (
              <Table.Tr key={turma.id}>
                <Table.Td>{turma.diasSemana}</Table.Td>
                <Table.Td>
                  {turma.horario}
                </Table.Td>
                <Table.Td>{turma.instrutor.nome}</Table.Td>
                <Table.Td>
                  {turma.modalidade}
                </Table.Td>
                <Table.Td>
                  <Group gap={4} justify="flex-end" wrap="nowrap">
                    <ActionIcon
                      variant="subtle"
                      color="gray"
                      aria-label="Editar"
                      onClick={() => abrirEdicao(turma)}
                    >
                      <IconPencil size={18} />
                    </ActionIcon>
                    <ActionIcon
                      variant="subtle"
                      color="red"
                      aria-label="Remover"
                      onClick={() => remover(turma)}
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

      <TurmaModal
        aberto={modalAberto}
        turma={emEdicao}
        onFechar={() => setModalAberto(false)}
        onSalvo={buscarTurmas}
      />
    </>
  );
}