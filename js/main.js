// DDI Chile — comportamiento mínimo del sitio
document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', () => {
  const boton = document.querySelector('.menu-boton');
  const menu = document.getElementById('menu');

  if (boton && menu) {
    const cerrar = () => {
      menu.classList.remove('abierto');
      boton.setAttribute('aria-expanded', 'false');
      boton.textContent = 'Menú';
    };

    boton.addEventListener('click', () => {
      const abierto = menu.classList.toggle('abierto');
      boton.setAttribute('aria-expanded', String(abierto));
      boton.textContent = abierto ? 'Cerrar' : 'Menú';
    });

    menu.querySelectorAll('a').forEach((enlace) => enlace.addEventListener('click', cerrar));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') cerrar(); });
  }

  const anio = document.querySelector('[data-anio]');
  if (anio) anio.textContent = String(new Date().getFullYear());
});
