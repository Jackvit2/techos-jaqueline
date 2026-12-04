class Usuario {
  constructor({ id = null, nome, email, senhaHash, perfil = 'tecnico' }) {
    this.id = id;
    this.nome = nome;
    this.email = email;
    this.senhaHash = senhaHash;
    this.perfil = perfil;
  }
}

module.exports = Usuario;