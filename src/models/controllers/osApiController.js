const OrdemServico = require('../models/ordemServico');

let ordens = [
  new OrdemServico(1, 1, 1, 'Tela não liga ao pressionar o botão de energia')
];
let proximoId = 2;

function listarTodas(req, res) {
  return res.status(200).json({
    sucesso: true,
    dados: ordens,
    mensagem: 'Ordens de serviço listadas com sucesso.'
  });
}

function criar(req, res) {
  const { clienteId, equipamentoId, descricaoDefeito } = req.body;

  if (!clienteId || !equipamentoId || !descricaoDefeito) {
    return res.status(400).json({
      sucesso: false,
      dados: null,
      mensagem: 'Informe clienteId, equipamentoId e descricaoDefeito.'
    });
  }

  const novaOs = new OrdemServico(proximoId++, clienteId, equipamentoId, descricaoDefeito);
  ordens.push(novaOs);

  return res.status(201).json({
    sucesso: true,
    dados: novaOs,
    mensagem: 'Ordem de serviço criada com sucesso.'
  });
}

function atualizar(req, res) {
  const id = Number(req.params.id);
  const osEncontrada = ordens.find((item) => Number(item.id) === id);

  if (!osEncontrada) {
    return res.status(404).json({
      sucesso: false,
      dados: null,
      mensagem: 'Ordem de serviço não encontrada.'
    });
  }

  const { status, descricaoDefeito } = req.body;
  if (status) {
    osEncontrada.status = status;
  }
  if (descricaoDefeito) {
    osEncontrada.descricaoDefeito = descricaoDefeito;
  }

  return res.status(200).json({
    sucesso: true,
    dados: osEncontrada,
    mensagem: 'Ordem de serviço atualizada com sucesso.'
  });
}

function remover(req, res) {
  const id = Number(req.params.id);
  const indice = ordens.findIndex((item) => Number(item.id) === id);

  if (indice === -1) {
    return res.status(404).json({
      sucesso: false,
      dados: null,
      mensagem: 'Ordem de serviço não encontrada.'
    });
  }

  ordens.splice(indice, 1);
  return res.status(204).send();
}

module.exports = {
  listarTodas,
  criar,
  atualizar,
  remover
};