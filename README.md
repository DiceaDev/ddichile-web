# DDI Chile · sitio web

Sitio corporativo de **DDI Chile** (Design, Development, Inspirations): servicios, proyectos (Pickrs, PickUP, DrivePass, Garzon Service), forma de trabajo y contacto.

## Stack

HTML, CSS y JavaScript sin dependencias ni build. Pensado para publicarse en GitHub Pages (u otro hosting estático).

- Fuente Archivo (variable, ejes de peso y ancho) servida desde `assets/fuentes/`. Licencia SIL OFL.
- Sin cookies, analítica ni recursos de terceros. Una CSP en `index.html` solo permite contenido del mismo sitio.

## Estructura

```
index.html           Página única
css/estilos.css      Estilos y tokens de color
js/main.js           Menú móvil y año del pie
assets/fuentes/      Archivo variable
assets/img/          Favicon, logos y capturas de los proyectos
```

## Ver en local

```bash
python3 -m http.server 8000
# abrir http://localhost:8000
```

## Pendientes

- Confirmar correo (y WhatsApp si aplica) de contacto: hoy dice `contacto@ddichile.cl`.
- Logo oficial de DDI Chile: hoy la marca es tipográfica.
- Dominio y hosting definitivos.
