
document.documentElement.classList.add('js');
const menuButton = document.querySelector('[data-menu-button]');
const navigation = document.querySelector('[data-navigation]');
function closeMenu() {
  if (!menuButton || !navigation) return;
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.textContent = 'Menu';
  navigation.dataset.open = 'false';
}
if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const opening = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(opening));
    menuButton.textContent = opening ? 'Close' : 'Menu';
    navigation.dataset.open = String(opening);
  });
  navigation.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu();
  });
}
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  const openDetails = document.querySelector('.nav-dropdown[open]');
  if (openDetails) {
    openDetails.open = false;
    openDetails.querySelector('summary').focus();
  } else if (menuButton && menuButton.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuButton.focus();
  }
});
document.addEventListener('click', event => {
  const details = document.querySelector('.nav-dropdown[open]');
  if (details && !details.contains(event.target)) details.open = false;
});
window.matchMedia('(min-width: 851px)').addEventListener('change', closeMenu);
document.querySelectorAll('[data-current-year]').forEach(node => {
  node.textContent = new Date().getFullYear();
});
