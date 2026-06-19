// ============ Tab switching ============
const tabs = document.querySelectorAll('.rail-tab');
const panels = document.querySelectorAll('.panel');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const target = tab.getAttribute('data-panel');
    tabs.forEach(t => t.classList.remove('active'));
    panels.forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById('panel-' + target).classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    // close mobile rail after selection
    document.getElementById('rail').classList.remove('open');
  });
});

// ============ Mobile rail toggle ============
const mobileToggle = document.getElementById('mobileToggle');
if (mobileToggle) {
  mobileToggle.addEventListener('click', () => {
    document.getElementById('rail').classList.toggle('open');
  });
}

// ============ Article reader overlay ============
const readerOverlay = document.getElementById('readerOverlay');
const readerContent = document.getElementById('readerContent');
const readerClose = document.getElementById('readerClose');

document.querySelectorAll('[data-reader]').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const key = link.getAttribute('data-reader');
    const html = ARTICLE_CONTENT[key];
    if (html) {
      readerContent.innerHTML = html;
      readerOverlay.classList.add('active');
      readerOverlay.scrollTop = 0;
      document.body.style.overflow = 'hidden';
    }
  });
});

function closeReader() {
  readerOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

readerClose.addEventListener('click', closeReader);
readerOverlay.addEventListener('click', (e) => {
  if (e.target === readerOverlay) closeReader();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeReader();
});
