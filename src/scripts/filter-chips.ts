/**
 * Filtro por categoria — JavaScript vanilla, instantâneo e acessível.
 *
 * Marcação esperada:
 *   <div data-filter-group data-filter-target="#lista" aria-label="…">
 *     <button type="button" data-filter="todos" aria-pressed="true">Todos</button>
 *     <button type="button" data-filter="slug-da-categoria" aria-pressed="false">…</button>
 *   </div>
 *   <p data-filter-status aria-live="polite"></p>
 *   <div id="lista"><article data-category="slug-da-categoria">…</article></div>
 *   <p data-filter-empty hidden>…</p>
 *
 * A categoria ativa é refletida em `?categoria=` (sem recarregar a página),
 * permitindo compartilhar um link já filtrado.
 */
const ALL = 'todos';

function initGroup(group: HTMLElement) {
  const target = document.querySelector<HTMLElement>(group.dataset.filterTarget ?? '');
  if (!target) return;

  const chips = Array.from(group.querySelectorAll<HTMLButtonElement>('[data-filter]'));
  const items = Array.from(target.querySelectorAll<HTMLElement>('[data-category]'));
  const status = document.querySelector<HTMLElement>('[data-filter-status]');
  const empty = document.querySelector<HTMLElement>('[data-filter-empty]');
  const noun = group.dataset.filterNoun ?? 'itens';

  function apply(filter: string, updateUrl: boolean) {
    const valid = chips.some((chip) => chip.dataset.filter === filter) ? filter : ALL;
    let visible = 0;

    chips.forEach((chip) => {
      chip.setAttribute('aria-pressed', String(chip.dataset.filter === valid));
    });

    items.forEach((item) => {
      const show = valid === ALL || item.dataset.category === valid;
      item.hidden = !show;
      if (show) visible += 1;
    });

    if (empty) empty.hidden = visible > 0;

    if (status) {
      const label = chips.find((chip) => chip.dataset.filter === valid)?.dataset.label ?? 'Todos';
      status.textContent = `${visible} ${noun} em “${label}”.`;
    }

    if (updateUrl) {
      const url = new URL(window.location.href);
      if (valid === ALL) url.searchParams.delete('categoria');
      else url.searchParams.set('categoria', valid);
      window.history.replaceState(null, '', url);
    }
  }

  chips.forEach((chip) => {
    chip.addEventListener('click', () => apply(chip.dataset.filter ?? ALL, true));
  });

  const initial = new URLSearchParams(window.location.search).get('categoria');
  if (initial) apply(initial, false);
}

document.querySelectorAll<HTMLElement>('[data-filter-group]').forEach(initGroup);
