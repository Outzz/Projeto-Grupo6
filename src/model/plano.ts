export class Plano {
  constructor(
    private id: string,
    private nome: string,
    private descricao: string,
    private valor: number,
    private duracao: string,
    private beneficios: string[],
    private ativo: boolean = true
  ) {
    if (!nome) throw new Error("nome obrigatório");
    if (!descricao) throw new Error("descrição obrigatória");
    if (!valor) throw new Error("valor obrigatório");
    if (!duracao) throw new Error("duração obrigatória");
    if (valor <= 0) throw new Error("valor deve ser maior que zero");
    if (nome.length < 3) throw new Error("nome muito curto");
  }

  static create(
    nome: string,
    descricao: string,
    valor: number,
    duracao: string,
    beneficios: string[]
  ) {
    const id = crypto.randomUUID();
    return new Plano(id, nome, descricao, valor, duracao, beneficios);
  }

  desativar(): void {
    this.ativo = false;
  }

  ativar(): void {
    this.ativo = true;
  }

  // Getters
  getId(): string { return this.id; }
  getNome(): string { return this.nome; }
  getDescricao(): string { return this.descricao; }
  getValor(): number { return this.valor; }
  getDuracao(): string { return this.duracao; }
  getBeneficios(): string[] { return this.beneficios; }
  isAtivo(): boolean { return this.ativo; }

  // Setters
  setNome(nome: string): void {
    if (!nome || nome.length < 3) throw new Error("nome inválido");
    this.nome = nome;
  }

  setDescricao(descricao: string): void {
    if (!descricao) throw new Error("descrição obrigatória");
    this.descricao = descricao;
  }

  setValor(valor: number): void {
    if (valor <= 0) throw new Error("valor deve ser maior que zero");
    this.valor = valor;
  }
}