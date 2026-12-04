class OrdemServico {
  constructor({
    id = null,
    clienteId,
    equipamentoId,
    tecnicoId = null,
    descricaoProblema,
    diagnostico = '',
    status = 'aberta'
  }) {
    this.id = id;
    this.clienteId = clienteId;
    this.equipamentoId = equipamentoId;
    this.tecnicoId = tecnicoId;
    this.descricaoProblema = descricaoProblema;
    this.diagnostico = diagnostico;
    this.status = status;
  }
}

module.exports = OrdemServico;