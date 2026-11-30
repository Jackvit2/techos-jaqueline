const OrdemServico = require('./ordemServico');

class GerenciadorOS {
  constructor() {
    if (GerenciadorOS.instancia) {
      return GerenciadorOS.instancia;
    }

    this.ordens = [];
    this.proximoId = 1;
    GerenciadorOS.instancia = this;
  }

  abrirOrdem({ clienteId, equipamentoId, tecnicoId = null, descricaoProblema }) {
    const novaOS = new OrdemServico({
      id: this.proximoId++,
      clienteId,
      equipamentoId,
      tecnicoId,
      descricaoProblema,
      status: 'aberta'
    });

    this.ordens.push(novaOS);
    return novaOS;
  }

  listarOrdens() {
    return this.ordens;
  }
}

module.exports = new GerenciadorOS();