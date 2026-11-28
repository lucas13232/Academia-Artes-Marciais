import { useEffect, useState } from "react";
import {
  Alert,
  Button,
  Group,
  Modal,
  NativeSelect,
  Checkbox,
  Stack,
  TextInput,
  MultiSelect,
} from "@mantine/core";
import { TimeInput } from "@mantine/dates";
import axios from "axios";
import type { Turma, TurmaInput } from "@academia/shared/src/turma.ts";
import type { Instrutor } from "@academia/shared/src/instrutor.ts";
import type { Aluno } from "@academia/shared/src/aluno.ts";
import {
  atualizarTurma,
  cadastrarTurma,
  listarInstrutores,
  listarAlunos,
} from "../services/api.ts";
import {turmaSchema} from "@academia/shared/src/turma.ts"

type Props = {
  aberto: boolean;
  turma: Turma | null; // null = turma nova; preenchida = editar
  onFechar: () => void;
  onSalvo: () => void;
};

export function TurmaModal({ aberto, turma, onFechar, onSalvo }: Props) {
  // As listas dos selects, que vêm da API
  const [alunos, setAlunos] = useState<Aluno[]>([]);
  const [instutores, setInstutores] = useState<Instrutor[]>([]);

  // O que a pessoa escolheu/digitou
  const [alunosSelecionados, setAlunosSelecionados] = useState<string[]>([]);
  const [instrutorId, setInstrutorId] = useState("");
  const [modalidade, setModalidade] = useState("");
  const [diasSemana, setDiasSemana] = useState<string[]>([]);
  const [horario, setHorario] = useState<TurmaInput["horario"]>("M");

  const [erro, setErro] = useState("");
  const [errosDosCampos, setErrosDosCampos] = useState<Record<string, string>>(
    {},
  );
  const [carregando, setCarregando] = useState(false);

  async function buscarListas() {
    try {
      setAlunos(await listarAlunos());
      setInstutores(await listarInstrutores());
    } catch {
      setErro("Não foi possível buscar instrutores e alunos na API");
    }
  }

  // Busca instrutores e alunos uma vez, quando a Home aparece
  useEffect(() => {
    buscarListas();
  }, []);


  // Ao abrir para editar: preenche os campos com a turma escolhida
  useEffect(() => {
    if (aberto && turma) {
      setAlunosSelecionados(turma.alunos.map((aluno) => String(aluno.id)));
      setInstrutorId(String(turma.instrutorId));
      setModalidade(String(turma.modalidade));
      setDiasSemana(turma.diasSemana);
      setHorario(turma.horario);
    }
  }, [aberto, turma]);

  function fechar() {
    // Limpa tudo para a próxima vez que o modal abrir
    setAlunosSelecionados([]);
    setInstrutorId("");
    setModalidade("");
    setDiasSemana([]);
    setHorario("");
    setErro("");
    setErrosDosCampos({});
    onFechar();
  }

  async function salvar() {
  setErro("");
  setErrosDosCampos({});
  setCarregando(true);

  try {
    const dados = {
      diasSemana,
      horario,
      modalidade,
      instrutorId: Number(instrutorId),
      alunoIds: alunosSelecionados.map(Number),
    };

    const dadosValidados = turmaSchema.parse(dados);

    if (turma)
      await atualizarTurma(turma.id, dadosValidados);
    else
      await cadastrarTurma(dadosValidados);

    onSalvo();
    fechar();
    } catch (e) {
      if (axios.isAxiosError(e) && e.response) {
        const dados = e.response.data;
        setErro(dados.mensagem);
        // Erro de cada campo: { setAlunosSelecionados: "...", data: "..." }
        const porCampo: Record<string, string> = {};
        if (dados.detalhes) {
          for (const detalhe of dados.detalhes)
            porCampo[detalhe.campo] = detalhe.mensagem;
        }
        setErrosDosCampos(porCampo);
      } else {
        setErro("Não foi possível conectar à API. Ela está rodando?");
      }
    }
    setCarregando(false);
  }

  return (
    <Modal
      opened={aberto}
      onClose={fechar}
      title={turma ? "Editar turma" : "Nova turma"}
      centered
    >
      <form
        onSubmit={(evento) => {
          evento.preventDefault();
          salvar();
        }}
      >
        <Stack>
          {erro && <Alert color="red">{erro}</Alert>}
          <MultiSelect
            label="Alunos"
            placeholder="Selecione os alunos"
            value={alunosSelecionados}
            onChange={setAlunosSelecionados}
            error={errosDosCampos.alunoIds}
            data={alunos.map((aluno) => ({
                value: String(aluno.id),
                label: aluno.nome,
            }))}
            />
          <NativeSelect
            label="Instrutor"
            value={instrutorId}
            onChange={(evento) => setInstrutorId(evento.target.value)}
            error={errosDosCampos.instrutorId}
            data={[
              { value: "", label: "Selecione o instrutor" },
              ...instutores.map((instrutor) => ({
                value: String(instrutor.id),
                label: `${instrutor.nome} (${instrutor.especialidade})`,
              })),
            ]}
          />
          <TextInput
            label="Modalidade"
            placeholder="Boxe"
            value={modalidade}
            onChange={(evento) => setModalidade(evento.target.value)}
            error={errosDosCampos.modalidade}
          />
          <TimeInput
            label="Horário"
            value={horario}
            onChange={(evento) => setHorario(evento.currentTarget.value)}
            error={errosDosCampos.horario}
          />
          <Checkbox.Group
            label="Dias da semana"
            value={diasSemana}
            onChange={setDiasSemana}
            >
            <Group mt="xs">
                <Checkbox value="SEG" label="SEG" />
                <Checkbox value="TER" label="TER" />
                <Checkbox value="QUA" label="QUA" />
                <Checkbox value="QUI" label="QUI" />
                <Checkbox value="SEX" label="SEX" />
                <Checkbox value="SAB" label="SAB" />
                <Checkbox value="DOM" label="DOM" />
            </Group>
            </Checkbox.Group>

          <Group justify="flex-end">
            <Button variant="default" onClick={fechar}>
              Cancelar
            </Button>
            <Button type="submit" loading={carregando}>
              Salvar
            </Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  );
}