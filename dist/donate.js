(() => {
  const menu = document.querySelector('.menu'), nav = document.querySelector('#navlinks');
  if (menu && nav) menu.addEventListener('click', () => { const open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', String(open)); });
})();
