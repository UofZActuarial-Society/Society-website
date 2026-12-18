(() => {
  const search = document.getElementById('resource-search');
  const category = document.getElementById('resource-category');
  const cards = Array.from(document.querySelectorAll('[data-resource]'));
  const count = document.getElementById('resource-count');
  const empty = document.getElementById('resource-empty');
  function filterResources() {
    const query = search.value.trim().toLowerCase();
    let visible = 0;
    cards.forEach(card => {
      const matchesTopic = !category.value || card.dataset.category === category.value;
      const matchesText = card.textContent.toLowerCase().includes(query);
      card.hidden = !(matchesTopic && matchesText);
      if (!card.hidden) visible += 1;
    });
    count.textContent = visible + ' of ' + cards.length + ' resources';
    empty.hidden = visible > 0;
  }
  document.getElementById('resource-controls').hidden = false;
  count.hidden = false;
  search.addEventListener('input', filterResources);
  category.addEventListener('change', filterResources);
  filterResources();
})();
