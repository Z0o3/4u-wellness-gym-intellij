# Home override - identidad oficial 4U Wellness Gym

Este archivo reemplaza la paleta azul/dorada del Master para la landing principal.
La direccion visual se obtuvo del perfil oficial de Instagram de 4U Wellness Gym
y de una muestra de su logotipo y publicaciones recientes.

## Paleta

| Rol | Valor | Uso |
|---|---:|---|
| Negro OLED | `#050705` | Hero, header, footer y bloques de alto impacto |
| Carbón | `#121512` | Tarjetas oscuras y fondos de fotografía |
| Verde lima | `#87BB0C` | Titulares, CTAs y diagonales de marca |
| Verde electrico | `#0DD351` | Detalles y estados interactivos |
| Verde oscuro | `#216B2B` | Texto verde accesible sobre fondos claros |
| Plata | `#D9DDD8` | Tratamiento tipografico del logotipo |
| Blanco humo | `#F4F6F1` | Fondos claros y texto sobre negro |

## Direccion visual

- Negro, plata y verde neon como combinacion dominante.
- Tipografia condensada, pesada y en mayusculas para titulares.
- Bloques rectos, diagonales, lineas de energia y textura sutil.
- El verde se usa como acento de conversion, no como fondo continuo.
- Sin azul, dorado, gradientes multicolor ni tarjetas suaves de estilo corporativo.
- Contraste minimo 4.5:1, foco visible y movimiento reducido respetado.

## Contenido y componentes

- Hero editorial con fotografía real de la comunidad; el mensaje se centra en
  superación y marca, sin referencias de colonia o dirección.
- Precios en una retícula de alto contraste; la mensualidad general se destaca
  en verde lima.
- Clases de combate en bloque dividido: disciplinas y requisitos a la izquierda,
  horarios del fin de semana a la derecha.
- Carrusel táctil con scroll-snap, controles de 52 px, navegación por teclado,
  contador accesible y fotografías reales en formato vertical.
- La fachada real sustituye el antiguo espacio de mapa ilustrado.
- Servicios e instalaciones se presentan en una retícula numerada de tres
  columnas, cerrada por una franja oscura de alto impacto con “El mejor ambiente”.

## Estados interactivos

- Botones, enlaces de navegación, perfiles sociales y controles del carrusel
  usan halo verde eléctrico en hover y foco visible.
- La respuesta dura entre 180 y 220 ms; al presionar se reduce el halo y el
  elemento baja 1 px para confirmar la acción.
- En pantallas táctiles las acciones no dependen del hover y mantienen un
  estado `active` perceptible.
- `prefers-reduced-motion` conserva los cambios de color y elimina el movimiento.
- El carrusel avanza cada 4.8 segundos, se detiene durante hover o foco y ofrece
  un control visible para pausar o reanudar; con movimiento reducido inicia pausado.
- Las tarifas son botones con `aria-pressed`: sólo la selección activa usa fondo
  verde eléctrico, halo y confirmación textual.
- Facebook e Instagram se agrupan como accesos flotantes equivalentes.
- El hero usa dos capas CSS animadas: una trama energética en desplazamiento y
  halos fosforescentes verdes que derivan lentamente detrás del contenido.
- La animación del hero es continua sólo cuando el sistema permite movimiento;
  con `prefers-reduced-motion` queda una composición verde estática.
