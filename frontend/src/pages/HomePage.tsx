import { useState } from "react";
import { AlunosPage } from "./AlunosPage";
import { TurmasPage } from "./TurmasPage";
import { MenuLateral } from "../components/MenuLateral";



type Props = {
  nome: string;
  onSair: () => void;
};

export function HomePage({ nome, onSair }: Props) {
  // Qual tela aparece no meio: "turmas" ou "alunos"
  const [pagina, setPagina] = useState("turmas");

  return (
    <MenuLateral
      nome={nome}
      onSair={onSair}
      pagina={pagina}
      onTrocarPagina={setPagina}
    >
      {pagina === "turmas" && <TurmasPage />}
      {pagina === "alunos" && <AlunosPage />}
    </MenuLateral>
  );
}