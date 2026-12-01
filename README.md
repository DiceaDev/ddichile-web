# DDI Chile · sitio web

Sitio corporativo de **DDI Chile** (Design, Development, Inspiration): servicios, proyectos (Pickrs, PickUP, DrivePass, Garzon Service), forma de trabajo y contacto.

## Stack

HTML, CSS y JavaScript sin dependencias ni build. Pensado para publicarse en GitHub Pages (u otro hosting estático).

- Fuente Archivo (variable, ejes de peso y ancho) servida desde `assets/fuentes/`. Licencia SIL OFL.
- Sin cookies, analítica ni recursos de terceros. Una CSP en `index.html` solo permite contenido del mismo sitio.

## Estructura

```
index.html           Portada (landing de una página)
proyectos.html       Portafolio completo con filtros por tipo
css/estilos.css      Estilos y tokens de color
js/main.js           Menú móvil y año del pie
js/proyectos.js      Datos de todos los proyectos (único archivo a editar)
js/portafolio.js     Dibuja las tarjetas de proyectos y los filtros
assets/fuentes/      Archivo variable
assets/img/          Favicon, logos y capturas de los proyectos
```

## Agregar un proyecto

1. Copia el logo (y capturas, si hay) en `assets/img/proyectos/`.
2. Suma una entrada en `js/proyectos.js` (los campos están explicados al inicio del archivo).
3. Con `destacado: true` aparece en la portada (máximo 6). Cuando hay más proyectos que los que muestra la portada, aparece solo el botón "Ver todos los proyectos", que lleva a `proyectos.html` con filtros por Apps y Sitios web.

## Ver en local

```bash
python3 -m http.server 8000
# abrir http://localhost:8000
```

## Publicación (GitHub Pages)

URL: https://diceadev.github.io/ddichile-web/

El sitio se publica desde la rama `main`, carpeta raíz (`/`), sin workflow ni build. Cada push a `main` actualiza la web en uno o dos minutos.

Configuración (una sola vez): *Settings → Pages → Build and deployment → Source: Deploy from a branch → `main` / `(root)`*. GitHub Pages en repos privados requiere un plan pago; con plan gratuito el repo debe ser público.

Si más adelante se usa un dominio propio, hay que actualizar las URL de `canonical`, `og:image`, `og:url`, `robots.txt` y `sitemap.xml`.

## Pendientes

- Confirmar correo (y WhatsApp si aplica) de contacto: hoy dice `contacto@ddichile.cl`.

- Dominio propio (opcional).
