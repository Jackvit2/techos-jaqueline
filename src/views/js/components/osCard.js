export function renderOsRow(os) {
  const statusMap = {
    ABERTA: { texto: 'Aberta', classe: 'badge-aberta' },
    EM_ANDAMENTO: { texto: 'Em Andamento', classe: 'badge-andamento' },
    CONCLUIDA: { texto: 'Concluída', classe: 'badge-concluida' }
  };

  const infoStatus = statusMap[os.status] || {
    texto: os.status,
    classe: 'badge-aberta'
  };

  return `
    <tr data-id="${os.id}">
      <td>#${os.id}</td>
      <td>${os.cliente}</td>
      <td>${os.equipamento}</td>
      <td><span class="badge ${infoStatus.classe}">${infoStatus.texto}</span></td>
      <td>
        <button type="button" class="btn btn-concluir" data-id="${os.id}">Concluir</button>
      </td>
    </tr>
  `;
}

export function renderResumoCards(ordens) {
  const abertas = ordens.filter((item) => item.status === 'ABERTA').length;
  const andamento = ordens.filter((item) => item.status === 'EM_ANDAMENTO').length;
  const concluidas = ordens.filter((item) => item.status === 'CONCLUIDA').length;

  return { abertas, andamento, concluidas };
}