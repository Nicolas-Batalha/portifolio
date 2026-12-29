// O formulário só aparece quando existe um número em data-whatsapp
const pedido = document.querySelector('#pedido');
const numero = pedido.dataset.whatsapp;
pedido.hidden = !numero;
pedido.addEventListener('submit', (e) => {
  e.preventDefault();
  const { nome, texto } = pedido.elements;
  const mensagem = `Oi, Nicolas! Meu nome é ${nome.value.trim()} e eu preciso de ${texto.value.trim()}.`;
  location.href = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
});
