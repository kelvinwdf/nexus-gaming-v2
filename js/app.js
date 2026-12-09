
document.addEventListener('DOMContentLoaded', () => {
  // Ativa todos os tooltips do Bootstrap.
  document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach(el => new bootstrap.Tooltip(el));

  // Pesquisa simples: filtra cards pelo texto digitado.
  const search = document.querySelector('[data-product-search]');
  const cards = [...document.querySelectorAll('[data-search-card]')];
  const status = document.querySelector('[data-search-status]');
  const empty = document.querySelector('.no-results');
  if (search && cards.length) {
    const filter = () => {
      const term = search.value.trim().toLocaleLowerCase('pt-BR');
      let visible = 0;
      cards.forEach(card => {
        const match = card.innerText.toLocaleLowerCase('pt-BR').includes(term);
        card.classList.toggle('d-none', !match);
        if (match) visible++;
      });
      if (status) status.textContent = term ? `${visible} produto(s) encontrado(s)` : '';
      if (empty) empty.style.display = visible ? 'none' : 'block';
    };
    search.addEventListener('input', filter);
  }

  // Modal de demonstração para ações de compra/favorito.
  document.querySelectorAll('[data-demo-action]').forEach(button => {
    button.addEventListener('click', () => {
      const modalEl = document.getElementById('demoModal');
      if (modalEl) bootstrap.Modal.getOrCreateInstance(modalEl).show();
    });
  });

  // Miniaturas atualizam o slide correspondente da galeria.
  document.querySelectorAll('[data-gallery-slide]').forEach(button => {
    button.addEventListener('click', () => {
      const carouselEl = document.getElementById('productCarousel');
      if (!carouselEl) return;
      bootstrap.Carousel.getOrCreateInstance(carouselEl).to(Number(button.dataset.gallerySlide));
      document.querySelectorAll('[data-gallery-slide]').forEach(item => item.classList.remove('active'));
      button.classList.add('active');
    });
  });
});
