import { useEffect, useState } from "react";
import {
  Alert,
  Button,
  Group,
  Modal,
  Stack,
  TextInput,
} from "@mantine/core";
import axios from "axios";
import type { Aluno, } from "@academia/shared/src/aluno.ts";


import {
  atualizarAluno,
  cadastrarAluno,
  
} from "../services/api.ts";


type Props = {
  aberto: boolean;
  aluno: Aluno | null; // null = aluno nova; preenchida = editar
  onFechar: () => void;
  onSalvo: () => void;
};

export function AlunoModal({ aberto, aluno, onFechar, onSalvo }: Props) {

  // O que a pessoa escolheu/digitou
  const [nome, setNome] = useState("");
  const [cpf, setCpf] = useState("");
  const [telefone, setTelefone] = useState("");
  const [email, setEmail] = useState("");
  
  const [erro, setErro] = useState("");
  const [errosDosCampos, setErrosDosCampos] = useState<Record<string, string>>(
    {},
  );
  const [carregando, setCarregando] = useState(false);


  // Ao abrir para editar: preenche os campos com a aluno escolhida
  useEffect(() => {
    if (aberto && aluno) {
      setNome(aluno.nome);
      setCpf(aluno.cpf);
      setTelefone(aluno.telefone);
      setEmail(aluno.email);
    }else {
      setNome("");
      setCpf("");
      setTelefone("");
      setEmail("");
    }
  }, [aberto, aluno]);

  function fechar() {
    // Limpa tudo para a próxima vez que o modal abrir
    setNome("");
    setCpf("");
    setTelefone("");
    setEmail("");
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
      nome,
      cpf,
      telefone,
      email,
    };

    if (aluno)
      await atualizarAluno(aluno.id, dados);
    else
      await cadastrarAluno(dados);

    onSalvo();
    fechar();
    } catch (e) {
      if (axios.isAxiosError(e) && e.response) {
        const dados = e.response.data;
        setErro(dados.mensagem);
        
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
      title={aluno ? "Editar aluno" : "Novo aluno"}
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
            <TextInput
                label="Nome"
                placeholder="Nome completo"
                value={nome}
                onChange={(evento) => setNome(evento.currentTarget.value)}
                error={errosDosCampos.nome}
            />

            <TextInput
                label="CPF"
                placeholder="Somente números"
                value={cpf}
                onChange={(evento) => setCpf(evento.currentTarget.value)}
                error={errosDosCampos.cpf}
            />

            <TextInput
                label="Telefone"
                placeholder="(00) 00000-0000"
                value={telefone}
                onChange={(evento) => setTelefone(evento.currentTarget.value)}
                error={errosDosCampos.telefone}
            />

            <TextInput
                label="E-mail"
                placeholder="email@exemplo.com"
                value={email}
                onChange={(evento) => setEmail(evento.currentTarget.value)}
                error={errosDosCampos.email}
            />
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