// Shared helpers used by every page.

// Call the API. Whatever SQL the backend ran is echoed back and
// shown in the bottom "SQL console" so you can see the query live.
async function api(method, url, body) {
  const res = await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json();
  if (data.sql) renderSQL(data.sql, data.params);
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
}

// Render the last executed SQL into the fixed bottom console.
function renderSQL(sql, params) {
  const box = document.getElementById('sql-console');
  if (!box) return;
  const paramText = params && params.length
    ? `<div class="params">-- params: ${JSON.stringify(params)}</div>`
    : '';
  box.innerHTML =
    `<div class="title">Last SQL executed</div>` +
    `<code>${escapeHtml(sql)}</code>${paramText}`;
}

function flash(el, message, ok = true) {
  el.textContent = message;
  el.className = `msg show ${ok ? 'ok' : 'err'}`;
  setTimeout(() => { el.className = 'msg'; }, 3500);
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"]/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}

// Highlight the current page in the navbar.
document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.page;
  const link = document.querySelector(`.navbar a[data-nav="${page}"]`);
  if (link) link.classList.add('active');
});
