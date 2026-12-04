const OrdemServico = require('../models/OrdemServico');

let ordens = [
  new OrdemServico({
    id: 1,
    clienteId: 1,
    equipamentoId: 1,
    descricaoProblema: 'Tela não liga ao pressionar o botão de energia'
  })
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
  const { clienteId, equipamentoId, descricaoDefeito, descricaoProblema } = req.body;
  const descricaoFinal = descricaoProblema || descricaoDefeito;

  if (!clienteId || !equipamentoId || !descricaoFinal) {
    return res.status(400).json({
      sucesso: false,
      dados: null,
      mensagem: 'Informe clienteId, equipamentoId e descricaoProblema.'
    });
  }

  const novaOs = new OrdemServico({
    id: proximoId++,
    clienteId: Number(clienteId),
    equipamentoId: Number(equipamentoId),
    descricaoProblema: descricaoFinal
  });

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

  const { status, descricaoDefeito, descricaoProblema } = req.body;
  const novaDescricao = descricaoProblema || descricaoDefeito;

  if (status) {
    osEncontrada.status = status;
  }
  if (novaDescricao) {
    osEncontrada.descricaoProblema = novaDescricao;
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