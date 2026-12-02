export function aplicarMascaraTelefone(inputId) {
  const telInput = document.getElementById(inputId);
  if (!telInput) return;

  telInput.addEventListener('input', (e) => {
    let v = e.target.value.replace(/\D/g, '').slice(0, 11);

    if (v.length > 10) {
      v = v.replace(/^(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3');
    } else if (v.length > 6) {
      v = v.replace(/^(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3');
    } else if (v.length > 2) {
      v = v.replace(/^(\d{2})(\d{0,5})/, '($1) $2');
    } else if (v.length > 0) {
      v = v.replace(/^(\d{0,2})/, '($1');
    }

    e.target.value = v;
  });
}

export function mostrarAlerta(titulo, mensagem, icone = 'success') {
  if (typeof Swal !== 'undefined') {
    return Swal.fire({
      title: titulo,
      text: mensagem,
      icon: icone,
      confirmButtonColor: '#1e3a8a'
    });
  }

  console.log(`${titulo}: ${mensagem}`);
}