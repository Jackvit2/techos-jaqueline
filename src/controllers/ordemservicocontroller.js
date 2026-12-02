const gerenciadorOS = require('../models/gerenciadoro');

class OrdemServicoController {
  listar(req, res) {
    const ordens = gerenciadorOS.listarOrdens();
    return res.status(200).json(ordens);
  }

  criar(req, res) {
    const { clienteId, equipamentoId, tecnicoId, descricaoProblema } = req.body;

    if (!clienteId || !equipamentoId || !descricaoProblema) {
      return res.status(400).json({
        erro: 'clienteId, equipamentoId e descricaoProblema são obrigatórios.'
      });
    }

    const novaOrdem = gerenciadorOS.abrirOrdem({
      clienteId,
      equipamentoId,
      tecnicoId,
      descricaoProblema
    });

    return res.status(201).json(novaOrdem);
  }

  atualizarStatus(req, res) {
    const { id } = req.params;
    const { status, diagnostico } = req.body;

    const ordemAtualizada = gerenciadorOS.atualizarStatus(id, status, diagnostico);

    if (!ordemAtualizada) {
      return res.status(404).json({ erro: 'Ordem de serviço não encontrada.' });
    }

    return res.status(200).json(ordemAtualizada);
  }
}

module.exports = new OrdemServicoController();