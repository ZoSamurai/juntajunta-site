/**
 * JuntaJunta — Script leve para tema Claro/Escuro do site,
 * cobertura de pré-lançamento com contagem regressiva até 01/01/2027,
 * navegação mobile acessível e simulador rápido no Hero.
 * Zero dependências externas.
 */
(function () {
  'use strict';

  const THEME_KEY = 'juntajunta-theme';
  const PREVIEW_KEY = 'juntajunta-preview';
  const LAUNCH_TIMESTAMP = new Date('2027-01-01T00:00:00-03:00').getTime();
  const root = document.documentElement;

  // Verifica imediatamente se o pré-lançamento deve ficar desbloqueado (evita flash)
  function isPrelaunchUnlocked() {
    if (Date.now() >= LAUNCH_TIMESTAMP) {
      return true;
    }
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('preview') === 'juju') {
        sessionStorage.setItem(PREVIEW_KEY, '1');
        return true;
      }
      if (sessionStorage.getItem(PREVIEW_KEY) === '1') {
        return true;
      }
    } catch (_) {
      // Ignora caso sessionStorage esteja indisponível
    }
    return false;
  }

  const prelaunchUnlockedInitially = isPrelaunchUnlocked();
  if (prelaunchUnlockedInitially) {
    root.setAttribute('data-prelaunch', 'unlocked');
  }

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

  function pad2(n) {
    return String(Math.max(0, n)).padStart(2, '0');
  }

  document.addEventListener('DOMContentLoaded', function () {
    // 0. Cobertura de Pré-Lançamento (apenas presente na index.html)
    const prelaunchOverlay = document.getElementById('prelaunch-overlay');
    if (prelaunchOverlay) {
      let countdownTimer = null;

      function unlockSite(persistPreview) {
        if (countdownTimer) {
          clearInterval(countdownTimer);
          countdownTimer = null;
        }
        if (persistPreview) {
          try {
            sessionStorage.setItem(PREVIEW_KEY, '1');
          } catch (_) {}
        }
        root.classList.remove('prelaunch-locked');
        prelaunchOverlay.classList.add('is-hiding');
        window.setTimeout(function () {
          root.setAttribute('data-prelaunch', 'unlocked');
          prelaunchOverlay.remove();
        }, 360);
      }

      if (prelaunchUnlockedInitially) {
        prelaunchOverlay.remove();
      } else {
        root.classList.add('prelaunch-locked');

        const elDays = document.getElementById('cd-days');
        const elHours = document.getElementById('cd-hours');
        const elMinutes = document.getElementById('cd-minutes');
        const elSeconds = document.getElementById('cd-seconds');

        function updateCountdown() {
          const diff = LAUNCH_TIMESTAMP - Date.now();
          if (diff <= 0) {
            unlockSite(false);
            return;
          }

          const totalSeconds = Math.floor(diff / 1000);
          const days = Math.floor(totalSeconds / 86400);
          const hours = Math.floor((totalSeconds % 86400) / 3600);
          const minutes = Math.floor((totalSeconds % 3600) / 60);
          const seconds = totalSeconds % 60;

          if (elDays) elDays.textContent = pad2(days);
          if (elHours) elHours.textContent = pad2(hours);
          if (elMinutes) elMinutes.textContent = pad2(minutes);
          if (elSeconds) elSeconds.textContent = pad2(seconds);
        }

        updateCountdown();
        countdownTimer = window.setInterval(updateCountdown, 1000);

        // Atalho secreto: 5 cliques seguidos no caranguejo JuJu
        const mascotBtn = document.getElementById('prelaunch-mascot');
        if (mascotBtn) {
          let tapCount = 0;
          let tapResetTimer = null;

          mascotBtn.addEventListener('click', function () {
            tapCount += 1;
            mascotBtn.classList.remove('is-tapped');
            void mascotBtn.offsetWidth;
            mascotBtn.classList.add('is-tapped');

            if (tapResetTimer) clearTimeout(tapResetTimer);
            if (tapCount >= 5) {
              unlockSite(true);
              return;
            }
            tapResetTimer = window.setTimeout(function () {
              tapCount = 0;
            }, 2500);
          });
        }
      }
    }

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
