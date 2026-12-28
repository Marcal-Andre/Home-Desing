const header = document.querySelector('.site-header');
const menuToggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('#menu-principal');

const closeMenu = () => {
  menu?.classList.remove('is-open');
  menuToggle?.setAttribute('aria-expanded', 'false');
};

menuToggle?.addEventListener('click', () => {
  const isOpen = menu?.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(Boolean(isOpen)));
});

menu?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));

const handleHeader = () => header?.classList.toggle('scrolled', window.scrollY > 20);
window.addEventListener('scroll', handleHeader, { passive: true });
handleHeader();

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

const year = document.querySelector('#current-year');
if (year) year.textContent = new Date().getFullYear();

const additionalProjects = [
  { category: 'kitchen', image: 'https://koala.sh/api/image/v2-a6lxs-plbdh.jpg?dream=&height=832&width=1216', alt: 'Cozinha moderna com ilha central', title: 'Cozinha de linhas leves', description: 'Uma cozinha contemporânea com ilha central, madeira quente e iluminação acolhedora.' },
  { category: 'kitchen', image: 'https://img.jome.com/images/height_600/plain/community_image/a6896549f720c563ddc82acc5d494674712db6912d136a236604c92f8c788c44.jpg', alt: 'Cozinha ampla com ilha e madeira', title: 'Cozinha aberta', description: 'Integração entre cozinha, jantar e jardim para uma rotina mais fluida.' },
  { category: 'kitchen', image: 'https://static.wixstatic.com/media/2f8863_f6b1236ecefb4278ab8b36313916f2f3~mv2.png/v1/fill/w_1000,h_571,al_c,q_90,usm_0.66_1.00_0.01/2f8863_f6b1236ecefb4278ab8b36313916f2f3~mv2.png', alt: 'Cozinha minimalista com iluminação natural', title: 'Cozinha essencial', description: 'Funcionalidade, armazenamento e materiais naturais em equilíbrio.' },
  { category: 'bedroom', image: 'https://amazingarchitecture.com/storage/files/1/architecture-firms/fran-silvestre-arquitectos/casa-sabater/casa-sabater-alicante-fran-silvestre-arquitectos-75.jpg', alt: 'Quarto minimalista com vista para o jardim', title: 'Suíte com vista', description: 'Um quarto sereno que amplia a sensação de espaço com luz e paisagem.' },
  { category: 'bedroom', image: 'https://amazingarchitecture.com/storage/files/1/architecture-firms/fran-silvestre-arquitectos/house-in-benahavis/house-in-benahavis-fran-silvestre-arquitectos-08.jpg', alt: 'Quarto minimalista com cama baixa', title: 'Refúgio minimalista', description: 'Materiais claros, linhas precisas e uma atmosfera de descanso.' },
  { category: 'bedroom', image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80', alt: 'Quarto integrado à floresta', title: 'Quarto entre árvores', description: 'A natureza entra pelas janelas e se torna parte da experiência do ambiente.' },
  { category: 'bedroom', image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80', alt: 'Quarto contemporâneo com janela ampla', title: 'Suíte contemplativa', description: 'Um ambiente silencioso, leve e conectado ao verde do lado de fora.' },
  { category: 'outdoor', image: 'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1200&q=80', alt: 'Terraço com piscina e pergolado', title: 'Terraço rooftop', description: 'Conforto, sombra e água em uma área externa pensada para receber.' },
  { category: 'outdoor', image: 'https://assets.cdn.filesafe.space/uwcriqPnmlgtdVp3p7Uy/media/0df23d44-1933-4cf6-8b6d-62f0867a24d6.png', alt: 'Varanda contemporânea com vista para árvores', title: 'Varanda entre copas', description: 'Uma extensão da sala que se abre para a paisagem e para a luz natural.' },
  { category: 'outdoor', image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80', alt: 'Terraço de luxo com piscina infinita', title: 'Terraço horizonte', description: 'A arquitetura enquadra a paisagem em um espaço de descanso e contemplação.' },
  { category: 'outdoor', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80', alt: 'Terraço moderno ao pôr do sol', title: 'Terraço ao entardecer', description: 'Um cenário sofisticado para relaxar, conversar e aproveitar o fim do dia.' },
  { category: 'bathroom', image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80', alt: 'Banheiro de mármore com banheira', title: 'Banho de mármore', description: 'Superfícies naturais e luz quente criam uma atmosfera de spa particular.' },
  { category: 'bathroom', image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80', alt: 'Banheiro escuro com metais dourados', title: 'Banho com personalidade', description: 'Contraste, metais marcantes e uma composição elegante para a rotina.' },
  { category: 'bathroom', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80', alt: 'Banheiro de luxo com iluminação suave', title: 'Banho de luz', description: 'Um ambiente de autocuidado com proporções generosas e iluminação delicada.' },
  { category: 'bathroom', image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80', alt: 'Banheiro elegante com banheira', title: 'Banho atemporal', description: 'Mármore, madeira e detalhes clássicos em uma leitura contemporânea.' },
  { category: 'office', image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80', alt: 'Home office minimalista com madeira', title: 'Escritório com foco', description: 'Organização e ergonomia para uma rotina produtiva e confortável.' },
  { category: 'office', image: 'https://images.unsplash.com/photo-1600607688960-e095ff83135c?auto=format&fit=crop&w=1200&q=80', alt: 'Escritório com janela panorâmica', title: 'Escritório panorâmico', description: 'Uma mesa sob medida posicionada para aproveitar a vista e a luz natural.' },
  { category: 'office', image: 'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1200&q=80', alt: 'Home office com mesa suspensa', title: 'Escritório integrado', description: 'Uma solução compacta e elegante para trabalhar sem perder o aconchego.' },
  { category: 'office', image: 'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=1200&q=80', alt: 'Home office com plantas e luz natural', title: 'Estúdio verde', description: 'Plantas, madeira e luz natural para estimular criatividade e bem-estar.' }
];

const galleryGrid = document.querySelector('.project-gallery-grid');
if (galleryGrid) {
  additionalProjects.forEach((project, index) => {
    const card = document.createElement('article');
    card.className = 'gallery-card is-visible';
    card.dataset.category = project.category;
    card.innerHTML = `<button class="gallery-image-button" type="button" data-lightbox data-image="${project.image}" data-title="${project.title}" data-description="${project.description}"><img src="${project.image}" alt="${project.alt}" loading="lazy" /><span class="gallery-expand" aria-hidden="true">↗</span></button><div class="gallery-card-info"><div><small>Referência arquitetônica · Curadoria</small><h3>${project.title}</h3></div><span>${String(15 + index).padStart(2, '0')}</span></div>`;
    galleryGrid.appendChild(card);
  });
}

const filterButtons = document.querySelectorAll('.filter-button');
const galleryCards = document.querySelectorAll('.gallery-card');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.toggle('is-active', item === button));
    galleryCards.forEach((card) => {
      const matches = filter === 'all' || card.dataset.category === filter;
      card.hidden = !matches;
      if (matches) card.classList.add('is-visible');
    });
  });
});

const lightbox = document.querySelector('#lightbox');
const lightboxImage = document.querySelector('#lightbox-image');
const lightboxTitle = document.querySelector('#lightbox-title');
const lightboxDescription = document.querySelector('#lightbox-description');
let lastFocusedElement;

const closeLightbox = () => {
  lightbox?.classList.remove('is-open');
  lightbox?.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  lastFocusedElement?.focus();
};

document.querySelectorAll('[data-lightbox]').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    if (!lightbox) return;
    lastFocusedElement = trigger;
    lightboxImage.src = trigger.dataset.image;
    lightboxImage.alt = trigger.querySelector('img')?.alt || trigger.dataset.title;
    lightboxTitle.textContent = trigger.dataset.title;
    lightboxDescription.textContent = trigger.dataset.description;
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    lightbox.querySelector('.lightbox-close')?.focus();
  });
});

document.querySelectorAll('[data-lightbox-close]').forEach((element) => element.addEventListener('click', closeLightbox));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && lightbox?.classList.contains('is-open')) closeLightbox();
});
