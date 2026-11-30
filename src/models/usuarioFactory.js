const Usuario = require('./usuario');

class UsuarioFactory {
  static criarUsuario({ tipo = 'tecnico', nome, email, senhaHash }) {
    const perfisValidos = ['tecnico', 'atendente', 'admin'];
    const perfilNormalizado = perfisValidos.includes(tipo) ? tipo : 'tecnico';

    return new Usuario({
      nome,
      email,
      senhaHash,
      perfil: perfilNormalizado
    });
  }
}

module.exports = UsuarioFactory;