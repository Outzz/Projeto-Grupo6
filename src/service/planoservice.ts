import { Plano } from "../model/plano";

export class PlanoService {
  lista: Plano[] = [];

  criarPlano(plano: {
    nome: string;
    descricao: string;
    preco: string;
    duracaoMeses: string;
  }): Plano {
    const novoPlano = Plano.create(
      plano.nome,
      plano.descricao,
      plano.preco,
      plano.duracaoMeses
    );
    this.lista.push(novoPlano);
    return novoPlano;
  }

  listarPlanos(): Plano[] {
    return this.lista;
  }

  buscarPlanoPorNome(nome: string): Plano | undefined {
    return this.lista.find((plano) => plano.getNome() === nome);
  }

  editarPlano(
    nome: string,
    dados: {
      descricao?: string;
      preco?: number;
      duracaoMeses?: number;
    }
  ): Plano | undefined {
    const plano = this.lista.find((p) => p.getNome() === nome);
    if (!plano) return undefined;

    if (dados.descricao) plano.setDescricao(dados.descricao);
    if (dados.preco !== undefined) plano.setPreco(dados.preco);
    if (dados.duracaoMeses !== undefined)
      plano.setDuracaoMeses(dados.duracaoMeses);

    return plano;
  }

  deletarPlano(nome: string): boolean {
    const index = this.lista.findIndex((p) => p.getNome() === nome);
    if (index === -1) return false;
    this.lista.splice(index, 1);
    return true;
  }
}
