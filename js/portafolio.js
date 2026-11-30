// Dibuja las tarjetas de proyectos a partir de window.PROYECTOS.
// En la portada (data-modo="destacados") muestra hasta 6 destacados y,
// si hay más proyectos que los mostrados, el botón "Ver todos".
// En proyectos.html (data-modo="todos") muestra todos con filtros por tipo.
(() => {
  const MAX_PORTADA = 6;
  const TIPOS = { app: 'Apps', web: 'Sitios web' };
  const ETIQUETAS = { tipo: 'Tipo', usuarios: 'Usuarios', tecnologia: 'Tecnología', estado: 'Estado' };

  const el = (etiqueta, clase, texto) => {
    const n = document.createElement(etiqueta);
    if (clase) n.className = clase;
    if (texto != null) n.textContent = texto;
    return n;
  };

  const esColorSeguro = (c) => typeof c === 'string' && /^#[0-9a-fA-F]{3,8}$/.test(c);

  function tarjeta(p) {
    const art = el('article', 'tarjeta');
    art.dataset.tipo = p.tipo;
    if (esColorSeguro(p.color)) art.style.setProperty('--fondo', p.color);
    if (esColorSeguro(p.acento)) art.style.setProperty('--acento', p.acento);

    const logo = el('img', 'tarjeta__logo' + (p.logoFicha ? ' tarjeta__logo--ficha' : ''));
    logo.src = p.logo;
    logo.alt = p.nombre;
    logo.loading = 'lazy';
    art.append(logo);

    art.append(el('h3', 'tarjeta__lema', p.lema));
    art.append(el('p', 'tarjeta__texto', p.descripcion));

    if (p.datos) {
      const ul = el('ul', 'datos');
      for (const clave of Object.keys(ETIQUETAS)) {
        if (!p.datos[clave]) continue;
        const li = el('li');
        li.append(el('span', null, ETIQUETAS[clave]), document.createTextNode(p.datos[clave]));
        ul.append(li);
      }
      art.append(ul);
    }

    if (p.enlace && /^https:\/\//.test(p.enlace.url)) {
      const a = el('a', 'enlace-claro', p.enlace.texto || 'Ver proyecto');
      a.href = p.enlace.url;
      a.rel = 'noopener';
      art.append(a);
    }

    if (Array.isArray(p.imagenes) && p.imagenes.length) {
      const forma = p.imagenes[0].forma === 'telefono' ? 'telefono' : 'foto';
      const fig = el('div', 'tarjeta__imagenes tarjeta__imagenes--' + forma);
      for (const im of p.imagenes) {
        const img = el('img');
        img.src = im.src;
        img.alt = im.alt || '';
        img.loading = 'lazy';
        fig.append(img);
      }
      art.append(fig);
    }
    return art;
  }

  function iniciar() {
    const grilla = document.querySelector('[data-proyectos]');
    const lista = Array.isArray(window.PROYECTOS) ? window.PROYECTOS : [];
    if (!grilla) return;

    if (grilla.dataset.modo === 'destacados') {
      const destacados = lista.filter((p) => p.destacado).slice(0, MAX_PORTADA);
      destacados.forEach((p) => grilla.append(tarjeta(p)));
      const verTodos = document.querySelector('[data-ver-todos]');
      if (verTodos && lista.length > destacados.length) verTodos.hidden = false;
      return;
    }

    // Modo "todos" con filtros
    lista.forEach((p) => grilla.append(tarjeta(p)));
    const filtros = document.querySelector('[data-filtros]');
    if (!filtros) return;

    const presentes = [...new Set(lista.map((p) => p.tipo))].filter((t) => TIPOS[t]);
    const opciones = [['todos', 'Todos']].concat(presentes.map((t) => [t, TIPOS[t]]));
    const contador = document.querySelector('[data-contador]');

    const aplicar = (tipo) => {
      let visibles = 0;
      grilla.querySelectorAll('.tarjeta').forEach((t) => {
        const ver = tipo === 'todos' || t.dataset.tipo === tipo;
        t.hidden = !ver;
        if (ver) visibles += 1;
      });
      filtros.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.tipo === tipo)));
      if (contador) contador.textContent = visibles === 1 ? '1 proyecto' : `${visibles} proyectos`;
    };

    for (const [tipo, texto] of opciones) {
      const b = el('button', 'filtro', texto);
      b.type = 'button';
      b.dataset.tipo = tipo;
      b.addEventListener('click', () => aplicar(tipo));
      filtros.append(b);
    }
    aplicar('todos');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
