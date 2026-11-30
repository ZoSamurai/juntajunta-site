/**
 * JuntaJunta — Script leve para tema Claro/Escuro do site,
 * navegação mobile acessível e simulador rápido no Hero.
 * Zero dependências externas.
 */
(function () {
  'use strict';

  const THEME_KEY = 'juntajunta-theme';
  const root = document.documentElement;

  function getPreferredTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    const toggleBtn = document.getElementById('theme-toggle');
    if (toggleBtn) {
      const label = theme === 'dark' ? 'Alternar para tema claro' : 'Alternar para tema escuro';
      toggleBtn.setAttribute('aria-label', label);
      toggleBtn.setAttribute('title', label);
    }
  }

  // Aplica imediatamente para evitar flash de tema incorreto
  applyTheme(getPreferredTheme());

  function formatBRL(value) {
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  document.addEventListener('DOMContentLoaded', function () {
    // 1. Toggle de tema global do site
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
      themeToggle.addEventListener('click', function () {
        const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
        const next = current === 'dark' ? 'light' : 'dark';
        localStorage.setItem(THEME_KEY, next);
        applyTheme(next);
      });
    }

    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) {
      if (!localStorage.getItem(THEME_KEY)) {
        applyTheme(e.matches ? 'dark' : 'light');
      }
    });

    // 2. Menu mobile acessível
    const menuToggle = document.getElementById('menu-toggle');
    const mobileNav = document.getElementById('mobile-nav');
    if (menuToggle && mobileNav) {
      menuToggle.addEventListener('click', function () {
        const isOpen = mobileNav.classList.toggle('is-open');
        menuToggle.setAttribute('aria-expanded', String(isOpen));
        menuToggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
      });

      mobileNav.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          mobileNav.classList.remove('is-open');
          menuToggle.setAttribute('aria-expanded', 'false');
        });
      });
    }

    // 3. Simulador rápido de Saldo no Hero
    const heroBalanceVal = document.getElementById('hero-balance-value');
    const heroBalanceStatus = document.getElementById('hero-balance-status');
    const heroInVal = document.getElementById('hero-in-value');
    const heroOutVal = document.getElementById('hero-out-value');
    const heroFlowIn = document.getElementById('hero-flow-in');
    const heroFlowOut = document.getElementById('hero-flow-out');
    const btnSimIn = document.getElementById('hero-sim-income');
    const btnSimOut = document.getElementById('hero-sim-expense');
    const btnSimReset = document.getElementById('hero-sim-reset');

    if (heroBalanceVal && btnSimIn && btnSimOut && btnSimReset) {
      const INITIAL_IN = 4650;
      const INITIAL_OUT = 2470;
      let totalIn = INITIAL_IN;
      let totalOut = INITIAL_OUT;

      function renderHeroFlow() {
        const balance = totalIn - totalOut;
        const sum = Math.max(1, totalIn + totalOut);
        const inPct = Math.max(8, Math.min(92, Math.round((totalIn / sum) * 100)));
        const outPct = 100 - inPct;

        heroBalanceVal.textContent = formatBRL(balance);
        heroInVal.textContent = formatBRL(totalIn);
        heroOutVal.textContent = formatBRL(totalOut);
        heroFlowIn.style.width = inPct + '%';
        heroFlowOut.style.width = outPct + '%';

        if (balance >= 0) {
          heroBalanceStatus.textContent = 'No azul';
          heroBalanceStatus.classList.remove('is-alert');
        } else {
          heroBalanceStatus.textContent = 'Saldo negativo';
          heroBalanceStatus.classList.add('is-alert');
        }
      }

      btnSimIn.addEventListener('click', function () {
        totalIn += 250;
        renderHeroFlow();
      });

      btnSimOut.addEventListener('click', function () {
        totalOut += 120;
        renderHeroFlow();
      });

      btnSimReset.addEventListener('click', function () {
        totalIn = INITIAL_IN;
        totalOut = INITIAL_OUT;
        renderHeroFlow();
      });
    }
  });
})();
