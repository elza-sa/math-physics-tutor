export function typesetMath(root = document) {
  const katex = window.katex;
  if (!katex) return;
  root.querySelectorAll('[data-math]').forEach((el) => {
    const tex = el.getAttribute('data-math') || '';
    const display = el.getAttribute('data-math-display') === 'true';
    try {
      katex.render(tex, el, { throwOnError: false, displayMode: display });
    } catch {
      el.textContent = tex;
    }
  });
}

export function mathSpan(tex, display = false) {
  if (!tex) return '';
  const mode = display ? 'true' : 'false';
  return `<span class="math-inline" data-math="${escapeAttr(tex)}" data-math-display="${mode}"></span>`;
}

function escapeAttr(value) {
  return String(value ?? '').replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));
}
