import { Matricula } from "../model/matricula";
import { Plano } from "../model/plano";

export class MatriculaService {
  lista: Matricula[] = [];

  criarMatricula(matricula: {
    nomeAluno: string;
    cpf: string;
    plano: Plano;
    dataInicio: string;
  }): Matricula {
    const novaMatricula = Matricula.create(
      matricula.nomeAluno,
      matricula.cpf,
      matricula.plano,
      matricula.dataInicio
    );
    this.lista.push(novaMatricula);
    return novaMatricula;
  }

  listarMatriculas(): Matricula[] {
    return this.lista;
  }

  buscarMatriculaPorCPF(cpf: string): Matricula | undefined {
    return this.lista.find((m) => m.getCpf() === cpf);
  }

  editarMatricula(
    cpf: string,
    dados: {
      nomeAluno?: string;
      plano?: Plano;
      dataInicio?: string;
    }
  ): Matricula | undefined {
    const matricula = this.lista.find((m) => m.getCpf() === cpf);
    if (!matricula) return undefined;

    if (dados.nomeAluno) matricula.setNomeAluno(dados.nomeAluno);
    if (dados.plano) matricula.setPlano(dados.plano);
    if (dados.dataInicio) matricula.setDataInicio(dados.dataInicio);

    return matricula;
  }

  deletarMatricula(cpf: string): boolean {
    const index = this.lista.findIndex((m) => m.getCpf() === cpf);
    if (index === -1) return false;
    this.lista.splice(index, 1);
    return true;
  }
}
