class Equipamento {
  constructor({ id = null, clienteId, tipo, marca, modelo, numeroSerie = null }) {
    this.id = id;
    this.clienteId = clienteId;
    this.tipo = tipo;
    this.marca = marca;
    this.modelo = modelo;
    this.numeroSerie = numeroSerie;
  }
}

module.exports = Equipamento;