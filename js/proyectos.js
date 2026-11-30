// Portafolio de DDI Chile: única fuente de datos de los proyectos.
//
// Para agregar un proyecto, suma un objeto a la lista. Campos:
//   id          identificador corto, sin espacios
//   nombre      nombre visible (texto alternativo del logo)
//   tipo        "app" o "web" (define el filtro del portafolio)
//   destacado   true para mostrarlo en la portada (máximo 6 se muestran ahí)
//   logo        imagen en assets/img/proyectos/ (idealmente en blanco o con fondo transparente)
//   logoFicha   true si el logo es a color y necesita una ficha blanca detrás
//   color       color de fondo de la tarjeta (el de la marca del proyecto)
//   acento      color de las etiquetas dentro de la tarjeta
//   lema        frase corta del proyecto
//   descripcion uno o dos párrafos cortos
//   datos       { tipo, usuarios, tecnologia, estado }
//   imagenes    opcional: [{ src, alt, forma: "telefono" | "foto" }]
//   enlace      opcional: { url, texto }
window.PROYECTOS = [
  {
    id: 'pickrs',
    nombre: 'Pickrs',
    tipo: 'app',
    destacado: true,
    logo: 'assets/img/proyectos/pickrs.webp',
    color: '#032539',
    acento: '#FA991C',
    lema: 'Picking más simple, más rápido.',
    descripcion: 'App Android para los operadores que preparan pedidos online en supermercados y centros de distribución. Guía la recolección con el escáner de códigos de barra, registra sustituciones y quiebres, arma los bultos y mide la productividad de cada turno.',
    datos: { tipo: 'App Android y backend', usuarios: 'Operadores de picking en tienda', tecnologia: 'React, Capacitor, ML Kit', estado: 'Piloto operacional' }
  },
  {
    id: 'pickup',
    nombre: 'PickUP Click & Collect',
    tipo: 'app',
    destacado: true,
    logo: 'assets/img/proyectos/pickup-color.webp',
    logoFicha: true,
    color: '#C40000',
    acento: '#FFFFFF',
    lema: 'Pedidos listos, clientes felices.',
    descripcion: 'La app hermana de Pickrs: Pickrs prepara el pedido y PickUP lo entrega. En el punto de retiro, el equipo ve qué pedidos están listos y qué clientes llegaron, valida el retiro con un código de 6 dígitos o QR y registra la entrega.',
    datos: { tipo: 'App Android y backend', usuarios: 'Equipos de puntos de retiro', tecnologia: 'React, Capacitor, ML Kit', estado: 'En producción' }
  },
  {
    id: 'drivepass',
    nombre: 'DrivePass',
    tipo: 'app',
    destacado: true,
    logo: 'assets/img/proyectos/drivepass.webp',
    color: '#101923',
    acento: '#7FD1BD',
    lema: 'Tu documentación, siempre contigo.',
    descripcion: 'Permiso de circulación, SOAP, revisión técnica y padrón en el teléfono, con avisos antes de que venzan y un Modo control que muestra el QR en grande. Lee las fechas sin internet y guarda todo cifrado, solo en el dispositivo.',
    datos: { tipo: 'App móvil y sitio web', usuarios: 'Conductores en Chile', tecnologia: 'React Native, Expo, OCR', estado: 'Disponible para Android' },
    imagenes: [
      { src: 'assets/img/proyectos/drivepass-inicio.webp', alt: 'Pantalla de inicio de DrivePass con documentos vigentes y por vencer', forma: 'telefono' },
      { src: 'assets/img/proyectos/drivepass-control.webp', alt: 'Modo control de DrivePass mostrando el QR del SOAP', forma: 'telefono' }
    ],
    enlace: { url: 'https://diceadev.github.io/drivepass/', texto: 'Conocer DrivePass' }
  },
  {
    id: 'garzon-service',
    nombre: 'Garzon Service',
    tipo: 'web',
    destacado: true,
    logo: 'assets/img/proyectos/garzon.webp',
    color: '#124D57',
    acento: '#F4B000',
    lema: 'Sitio web y sistema de gestión para eventos.',
    descripcion: 'Sitio comercial para una empresa de garzones, bartenders y personal para eventos, con un cotizador paso a paso. Por dentro, un sistema que ordena cotizaciones, reservas, personal, calendario y la rentabilidad de cada evento.',
    datos: { tipo: 'Sitio web y sistema interno', usuarios: 'Clientes y equipo administrativo', tecnologia: 'WordPress, PHP, Bootstrap', estado: 'En desarrollo activo' },
    imagenes: [
      { src: 'assets/img/proyectos/garzon-evento.webp', alt: 'Equipo de Garzon Service atendiendo un evento', forma: 'foto' }
    ]
  }
];
