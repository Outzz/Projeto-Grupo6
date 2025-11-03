export class Aluno {
  constructor(
    private id: string,
    private nome: string,
    private email: string,
    private telefone: string,
    private senha: string,
  ) {
    if (!nome) throw new Error("nome obrigatório");
    if (!email) throw new Error("email obrigatório");
    if (!telefone) throw new Error("telefone obrigatório");
    if (!senha) throw new Error("senha obrigatória");
    if (nome.length < 3) throw new Error("nome muito curto");
    if (senha.length < 6) throw new Error("senha muito curta");
  }

  static create(
    nome: string,
    email: string,
    telefone: string,
    senha: string
  ) {
    const id = crypto.randomUUID();
    const hashedPassword = bcrypt.hashSync(senha, 10);
    return new Aluno(id, nome, email, telefone, senha, hashedPassword);
  }

  verifyPassword(senha: string): boolean {
    return bcrypt.compareSync(senha, this.senha);
  }


  // Getters
  getId(): string { return this.id; }
  getNome(): string { return this.nome; }
  getEmail(): string { return this.email; }
  getTelefone(): string { return this.telefone; }

  // Setters
  setNome(nome: string): void {
    if (!nome || nome.length < 3) throw new Error("nome inválido");
    this.nome = nome;
  }

  setEmail(email: string): void {
    if (!email) throw new Error("email obrigatório");
    this.email = email;
  }

  setTelefone(telefone: string): void {
    if (!telefone) throw new Error("telefone obrigatório");
    this.telefone = telefone;
  }

  setSenha(senha: string): void {
    if (senha.length < 6) throw new Error("senha muito curta");
    this.senha = bcrypt.hashSync(senha, 10);
  }
}