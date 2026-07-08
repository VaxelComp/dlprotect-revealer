const listEl = document.getElementById('list');
const countEl = document.getElementById('count');
const statusEl = document.getElementById('status');

function render(links) {
  const urls = links.map((l) => l.url);
  listEl.value = urls.join('\n');
  countEl.textContent = urls.length + (urls.length > 1 ? ' liens' : ' lien');
}

function load() {
  chrome.storage.local.get({ links: [] }, (data) => render(data.links));
}

function flash(msg) {
  statusEl.textContent = msg;
  setTimeout(() => { statusEl.textContent = ''; }, 1500);
}

document.getElementById('copy').addEventListener('click', () => {
  if (!listEl.value) { flash('Liste vide'); return; }
  navigator.clipboard.writeText(listEl.value)
    .then(() => flash('✔ Copié dans le presse-papier'))
    .catch(() => {
      listEl.removeAttribute('readonly');
      listEl.select();
      document.execCommand('copy');
      listEl.setAttribute('readonly', '');
      flash('✔ Copié');
    });
});

document.getElementById('clear').addEventListener('click', () => {
  chrome.storage.local.set({ links: [] }, () => {
    render([]);
    flash('Liste vidée');
  });
});

// Mise à jour en direct si un lien s'ajoute pendant que le popup est ouvert
chrome.storage.onChanged.addListener((changes, area) => {
  if (area === 'local' && changes.links) render(changes.links.newValue || []);
});

load();
