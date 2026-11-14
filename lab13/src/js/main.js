// =============================================
// main.js - головний JavaScript файл
// Автор: Собко Ігор Олександрович, 301-ТН
// =============================================

'use strict';

// ---- Активний пункт меню -------------------
function setActiveNav() {
  const links = document.querySelectorAll('.nav__link');
  links.forEach(link => {
    link.addEventListener('click', function (e) {
      links.forEach(l => l.classList.remove('nav__link--active'));
      this.classList.add('nav__link--active');
    });
  });
}

// ---- Пошук по картках ----------------------
function initSearch() {
  const input  = document.getElementById('search-input');
  const btn    = document.getElementById('search-btn');
  const cards  = document.querySelectorAll('.card');

  function doSearch() {
    const query = input.value.toLowerCase().trim();
    cards.forEach(card => {
      const title = card.querySelector('.card__title');
      const text  = title ? title.textContent.toLowerCase() : '';
      card.style.display = (!query || text.includes(query)) ? '' : 'none';
    });
  }

  if (input) input.addEventListener('input', doSearch);
  if (btn)   btn.addEventListener('click', doSearch);
}

// ---- Scroll-to-top кнопка ------------------
function initScrollTop() {
  const btn = document.createElement('button');
  btn.id = 'scroll-top';
  btn.textContent = '↑';
  btn.style.cssText = `
    position: fixed; bottom: 24px; right: 24px;
    background: #e50914; color: #fff; border: none;
    width: 42px; height: 42px; border-radius: 50%;
    font-size: 20px; cursor: pointer; opacity: 0;
    transition: opacity 0.3s; z-index: 999;
  `;
  document.body.appendChild(btn);

  window.addEventListener('scroll', () => {
    btn.style.opacity = window.scrollY > 300 ? '1' : '0';
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ---- Ініціалізація -------------------------
document.addEventListener('DOMContentLoaded', function () {
  setActiveNav();
  initSearch();
  initScrollTop();
  console.log('MультКіно: JavaScript ініціалізовано ✔');
});
