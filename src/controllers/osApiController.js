const pool = require('../config/db');

// GET /api/os -> listarTodas
async function listarTodas(req, res) {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM ordens_servico ORDER BY id DESC'
    );
    return res.status(200).json(rows);
  } catch (error) {
    console.error('Erro ao listar ordens de serviço:', error);
    return res.status(500).json({ erro: 'Erro interno ao listar ordens de serviço.', mensagem: 'Erro interno ao listar ordens de serviço.' });
  }
}

// POST /api/os -> criar
async function criar(req, res) {
  try {
    const body = req.body || {};
    const clienteId = body.cliente_id ?? body.clienteId;
    const equipamentoId = body.equipamento_id ?? body.equipamentoId;
    const descricaoDefeito =
      body.descricao_defeito ?? body.descricaoDefeito ?? body.descricaoProblema;
    const statusFinal = body.status || 'ABERTA';

    if (!clienteId || !equipamentoId || !descricaoDefeito) {
      return res.status(400).json({
        erro: 'Os campos clienteId e descricaoDefeito são obrigatórios.',
        mensagem: 'Os campos clienteId e descricaoDefeito são obrigatórios.'
      });
    }

    const [result] = await pool.query(
      `INSERT INTO ordens_servico (cliente_id, equipamento_id, descricao_defeito, status)
       VALUES (?, ?, ?, ?)`,
      [Number(clienteId), Number(equipamentoId), descricaoDefeito, statusFinal]
    );

    const [novaOS] = await pool.query(
      'SELECT * FROM ordens_servico WHERE id = ?',
      [result.insertId]
    );

    const registro = novaOS[0] || { id: result.insertId };
    return res.status(201).json({
      ...registro,
      dados: registro
    });
  } catch (error) {
    console.error('Erro ao criar ordem de serviço:', error);
    return res.status(500).json({
      erro: 'Erro interno ao criar ordem de serviço.',
      mensagem: error.sqlMessage || error.message || 'Erro interno ao criar ordem de serviço.'
    });
  }
}

// PUT /api/os/:id -> atualizar
async function atualizar(req, res) {
  try {
    const { id } = req.params;
    const body = req.body || {};

    const [existente] = await pool.query(
      'SELECT * FROM ordens_servico WHERE id = ?',
      [id]
    );

    if (existente.length === 0) {
      return res.status(404).json({ erro: 'Ordem de serviço não encontrada.' });
    }

    const atual = existente[0];
    const clienteId = body.cliente_id ?? body.clienteId ?? atual.cliente_id;
    const equipamentoId = body.equipamento_id ?? body.equipamentoId ?? atual.equipamento_id;
    const descricaoDefeito =
      body.descricao_defeito ??
      body.descricaoDefeito ??
      body.descricaoProblema ??
      atual.descricao_defeito;
    const status = body.status ?? atual.status;

    const [result] = await pool.query(
      `UPDATE ordens_servico
       SET cliente_id = ?, equipamento_id = ?, descricao_defeito = ?, status = ?
       WHERE id = ?`,
      [Number(clienteId), Number(equipamentoId), descricaoDefeito, status, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ erro: 'Ordem de serviço não encontrada.' });
    }

    const [atualizada] = await pool.query(
      'SELECT * FROM ordens_servico WHERE id = ?',
      [id]
    );

    return res.status(200).json(atualizada[0]);
  } catch (error) {
    console.error('Erro ao atualizar ordem de serviço:', error);
    return res.status(500).json({ erro: 'Erro interno ao atualizar ordem de serviço.' });
  }
}

// DELETE /api/os/:id -> remover
async function remover(req, res) {
  try {
    const { id } = req.params;
    const [result] = await pool.query(
      'DELETE FROM ordens_servico WHERE id = ?',
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ erro: 'Ordem de serviço não encontrada.' });
    }

    return res.status(200).json({ mensagem: 'Ordem de serviço removida com sucesso.' });
  } catch (error) {
    console.error('Erro ao remover ordem de serviço:', error);
    return res.status(500).json({ erro: 'Erro interno ao remover ordem de serviço.' });
  }
}

module.exports = {
  listarTodas,
  criar,
  atualizar,
  remover
};