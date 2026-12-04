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
    return res.status(500).json({ erro: 'Erro interno ao listar ordens de serviço.' });
  }
}

// POST /api/os -> criar
async function criar(req, res) {
  try {
    const { cliente_id, equipamento_id, descricao_defeito, status } = req.body;

    if (!cliente_id || !equipamento_id || !descricao_defeito) {
      return res.status(400).json({
        erro: 'Os campos cliente_id, equipamento_id e descricao_defeito são obrigatórios.'
      });
    }

    const statusFinal = status || 'ABERTA';

    const [result] = await pool.query(
      `INSERT INTO ordens_servico (cliente_id, equipamento_id, descricao_defeito, status)
       VALUES (?, ?, ?, ?)`,
      [cliente_id, equipamento_id, descricao_defeito, statusFinal]
    );

    const [novaOS] = await pool.query(
      'SELECT * FROM ordens_servico WHERE id = ?',
      [result.insertId]
    );

    return res.status(201).json(novaOS[0]);
  } catch (error) {
    console.error('Erro ao criar ordem de serviço:', error);
    return res.status(500).json({ erro: 'Erro interno ao criar ordem de serviço.' });
  }
}

// PUT /api/os/:id -> atualizar
async function atualizar(req, res) {
  try {
    const { id } = req.params;
    const { cliente_id, equipamento_id, descricao_defeito, status } = req.body;

    const [existente] = await pool.query(
      'SELECT * FROM ordens_servico WHERE id = ?',
      [id]
    );

    if (existente.length === 0) {
      return res.status(404).json({ erro: 'Ordem de serviço não encontrada.' });
    }

    const atual = existente[0];
    const [result] = await pool.query(
      `UPDATE ordens_servico
       SET cliente_id = ?, equipamento_id = ?, descricao_defeito = ?, status = ?
       WHERE id = ?`,
      [
        cliente_id ?? atual.cliente_id,
        equipamento_id ?? atual.equipamento_id,
        descricao_defeito ?? atual.descricao_defeito,
        status ?? atual.status,
        id
      ]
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