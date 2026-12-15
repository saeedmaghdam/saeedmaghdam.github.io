// Project tilted rings onto the hero plane in drawing order.
const mesh = document.querySelector('#mesh');
if (mesh) {
  for (let ring = 0; ring < 84; ring++) {
    const a = ring * Math.PI / 42;
    const points = [];
    for (let step = 0; step < 48; step++) {
      const b = step * Math.PI / 24 + 3 * a;
      const radius = 131 + 57 * Math.cos(b);
      const x = radius * Math.cos(a);
      const y = radius * Math.sin(a) * .59 + 48 * Math.sin(b) + 32 * Math.sin(2 * a);
      points.push([233 + x * .9 + y * .43, 185 + y * .9 - x * .43]);
    }
    const polygon = document.createElementNS(mesh.namespaceURI, 'polygon');
    polygon.setAttribute('points', points.join(' '));
    polygon.setAttribute('stroke', ring < 42 ? '#5ff5be' : '#47abab');
    mesh.append(polygon);
  }
}

const sort = document.querySelector('#sort');
if (sort) {
  const posts = document.querySelector('#posts');
  let newest = true;
  sort.hidden = false;
  sort.addEventListener('click', () => {
    posts.replaceChildren(...Array.from(posts.children).reverse());
    newest = !newest;
    sort.textContent = newest ? 'Newest first ↓' : 'Oldest first ↑';
  });
}

const query = document.querySelector('#query');
if (query) {
  const input = query.querySelector('input');
  const results = [...document.querySelectorAll('[data-search]')].map(node => ({
    node, text: (node.textContent + ' ' + node.dataset.search).toLowerCase()
  }));
  function filter() {
    const words = input.value.toLowerCase().trim().split(/\s+/);
    let count = 0;
    for (const {node, text} of results) {
      node.hidden = !words.every(word => text.includes(word));
      if (!node.hidden) count++;
    }
    document.querySelector('#count').textContent = count
      ? count + (count === 1 ? ' article' : ' articles')
      : 'No matches. Try a different keyword.';
  }
  query.hidden = false;
  input.addEventListener('input', filter);
  window.addEventListener('pageshow', filter);
  filter();
}

if (navigator.clipboard) {
  for (const block of document.querySelectorAll('.highlight')) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = 'Copy code';
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(block.querySelector('code').textContent);
        button.textContent = 'Copied';
      } catch {
        button.textContent = 'Select code to copy manually';
      }
      setTimeout(() => { button.textContent = 'Copy code'; }, 2200);
    });
    block.prepend(button);
  }
}
