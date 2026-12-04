class Cliente {
  constructor({ id = null, nome, telefone, email = null, endereco = null }) {
    this.id = id;
    this.nome = nome;
    this.telefone = telefone;
    this.email = email;
    this.endereco = endereco;
  }
}

module.exports = Cliente;