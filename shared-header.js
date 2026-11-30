/* index.html is the single source of truth for the header. */
(async function () {
  const script = document.currentScript;
  const target = document.getElementById('shared-header');
  if (!target || !script) return;
  const indexURL = new URL('index.html', script.src);
  if (location.protocol === 'file:') return;
  try {
    const response = await fetch(indexURL, {cache: 'no-cache'});
    if (!response.ok) throw new Error('Header request failed');
    const page = new DOMParser().parseFromString(await response.text(), 'text/html');
    const header = page.querySelector('header');
    if (!header) throw new Error('Header missing from index.html');
    for (const element of header.querySelectorAll('[href], [src]')) {
      for (const attr of ['href', 'src']) {
        const value = element.getAttribute(attr);
        if (value && !value.startsWith('#')) element.setAttribute(attr, new URL(value, indexURL).href);
      }
    }
    target.replaceWith(document.importNode(header, true));
  } catch (error) {
    // Keep the existing static header if fetching fails.
    console.warn('Shared header:', error);
  }
})();
