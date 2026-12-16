const chinese = new URLSearchParams(location.search).get('lang') === 'zh';
const languageLink = document.getElementById('language');

if (chinese) {
  document.documentElement.lang = 'zh-CN';
  document.title = '梁熙 Xi Liang | 计算机视觉 · 海南大学';
  document.querySelector('nav').setAttribute('aria-label', '页面导航');
  document.querySelectorAll('[data-zh]').forEach(element => {
    element.textContent = element.dataset.zh;
  });
  languageLink.textContent = 'English';
  languageLink.lang = languageLink.hreflang = 'en';
}

function updateLanguageLink() {
  languageLink.href = location.pathname + (chinese ? '' : '?lang=zh') + location.hash;
}
updateLanguageLink();
window.addEventListener('hashchange', updateLanguageLink);

const printButton = document.getElementById('print');
printButton.hidden = false;
printButton.addEventListener('click', () => window.print());
