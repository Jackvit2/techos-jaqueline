const ordemservico = require('./ordemservicos');

class gerenciadoros {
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
      diagnostico: '',
      status: 'aberta'
    });

    this.ordens.push(novaOS);
    return novaOS;
  }

  buscarPorId(id) {
    return this.ordens.find((os) => os.id === Number(id)) || null;
  }

  atualizarStatus(id, novoStatus, diagnostico = null) {
    const os = this.buscarPorId(id);
    if (!os) {
      return null;
    }

    os.status = novoStatus;
    if (diagnostico !== null) {
      os.diagnostico = diagnostico;
    }

    return os;
  }

  listarOrdens() {
    return this.ordens;
  }
}

module.exports = new GerenciadorOS();