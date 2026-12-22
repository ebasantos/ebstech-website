// Nav: sem fundo no topo; barra preta depois de 40 px; some ao descer (depois de meia tela) e volta ao subir.
export function nav() {
  const el = document.querySelector('[data-nav]');
  let last = window.scrollY, dir = last;
  return () => {
    const y = window.scrollY;
    if (y === last) return;
    el.classList.toggle('is-scrolled', y > 40);
    if (y > dir + 6) { el.classList.toggle('is-hidden', y > window.innerHeight / 2); dir = y; }
    else if (y < dir - 6) { el.classList.remove('is-hidden'); dir = y; }
    last = y;
  };
}
