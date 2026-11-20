(() => {
  const controls = document.querySelector('.directory-tools');
  const search = document.querySelector('#directory-search');
  const clear = document.querySelector('#directory-clear');
  const status = document.querySelector('#directory-status');
  const empty = document.querySelector('#directory-empty');
  const cards = [...document.querySelectorAll('#sticker-directory > li')];
  if (!controls || !search || !clear || !status || !empty || !cards.length) return;
  const normalize = (text) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
  const entries = cards.map((card) => [card, normalize([...card.querySelectorAll('h3, p')].map(el => el.textContent).join(' '))]);
  const filter = () => {
    const words = normalize(search.value.trim()).split(/\s+/).filter(Boolean);
    let count = 0;
    for (const [card, text] of entries) {
      card.hidden = !words.every(word => text.includes(word));
      if (!card.hidden) count++;
    }
    clear.disabled = !search.value;
    empty.hidden = count !== 0;
    status.textContent = `${count} of ${cards.length} locations`;
  };
  search.addEventListener('input', filter);
  clear.addEventListener('click', () => { search.value = ''; filter(); search.focus(); });
  filter();
  controls.hidden = false;
})();
