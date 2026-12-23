# Secret Santa — Identity Protocol

**Un proyecto personal para el amigo invisible de mi familia en Nochebuena de 2026.**

Podría haber dejado una pista en un papel. En su lugar, monté una agencia de inteligencia navideña para investigar quién había comprado el regalo.

El juego empieza con una tarjeta y un código QR junto al paquete. Quien recibe el regalo tiene que resolver cuatro pruebas desde el móvil y leer los mensajes en voz alta. Así puede jugar toda la mesa, especialmente cuando toca pedir ayuda a la central.

[**Abrir el expediente SS-2026-009**](https://scarlosdev.github.io/secret-santa-protocol/)

> Si has llegado aquí por curiosidad, juega antes de mirar el código. Las respuestas están en los archivos y la SCIA no se hace responsable de los spoilers.

## Cómo está hecho

Usé HTML, CSS y JavaScript sin frameworks. El radar y el holograma se dibujan con Canvas, los iconos son SVG y los sonidos opcionales se generan con Web Audio. Todo funciona en el navegador, sin cuentas, permisos ni servidor de aplicación.

Para probarlo en local, descarga el repositorio, descomprime el ZIP y abre `index.html`. La versión pública se sirve desde la raíz de la rama `main` en GitHub Pages.
