const statusMap = {
  ABERTA: { classe: 'badge-aberta', texto: 'Aberta' },
  EM_ANDAMENTO: { classe: 'badge-andamento', texto: 'Em andamento' },
  CONCLUIDA: { classe: 'badge-concluida', texto: 'Concluída' }
};

export function renderOsRow(os) {
  const statusKey = String(os.status || 'ABERTA').toUpperCase();
  const infoStatus = statusMap[statusKey] || {
    classe: 'badge-aberta',
    texto: statusKey
  };

  const clienteTexto = os.cliente ?? `Cliente #${os.cliente_id ?? os.clienteId ?? '-'}`;
  const equipamentoTexto =
    os.equipamento ??
    os.descricao_defeito ??
    os.descricaoProblema ??
    `Equipamento #${os.equipamento_id ?? os.equipamentoId ?? '-'}`;

  const botaoAndamento =
    statusKey !== 'EM_ANDAMENTO' && statusKey !== 'CONCLUIDA'
      ? `<button type="button" class="btn btn-andamento" data-id="${os.id}">Em andamento</button>`
      : '';

  const botaoConcluir =
    statusKey !== 'CONCLUIDA'
      ? `<button type="button" class="btn btn-concluir" data-id="${os.id}">Concluir</button>`
      : '';

  return `
    <tr data-id="${os.id}">
      <td>#${os.id}</td>
      <td>${clienteTexto}</td>
      <td>${equipamentoTexto}</td>
      <td><span class="badge ${infoStatus.classe}">${infoStatus.texto}</span></td>
      <td style="display: flex; gap: 0.4rem; flex-wrap: wrap;">
        ${botaoAndamento}
        ${botaoConcluir}
      </td>
    </tr>
  `;
}

export function renderResumoCards(ordens = []) {
  const lista = Array.isArray(ordens) ? ordens : [];
  const abertas = lista.filter((item) => String(item.status || '').toUpperCase() === 'ABERTA').length;
  const andamento = lista.filter((item) => String(item.status || '').toUpperCase() === 'EM_ANDAMENTO').length;
  const concluidas = lista.filter((item) => String(item.status || '').toUpperCase() === 'CONCLUIDA').length;

  return { abertas, andamento, concluidas };
}