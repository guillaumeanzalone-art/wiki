(() => {
  const input = document.getElementById('wikiSearch');
  const sections = [...document.querySelectorAll('.wiki-section')];
  const empty = document.getElementById('wikiEmpty');
  if (!input || !sections.length) return;
  const normalize = value => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  input.addEventListener('input', () => {
    const query = normalize(input.value.trim());
    let visible = 0;
    sections.forEach(section => {
      const haystack = normalize(`${section.dataset.search || ''} ${section.textContent || ''}`);
      const show = !query || haystack.includes(query);
      section.classList.toggle('hidden', !show);
      if (show) visible += 1;
    });
    if (empty) empty.style.display = visible ? 'none' : 'block';
  });
})();
