# Secret Santa — Identity Protocol

Una misión para Gasti en la Nochebuena del 24 de diciembre de 2026. La Santa Claus Intelligence Agency ha detectado un regalo de procedencia desconocida. El agente debe leer las instrucciones en voz alta y superar cuatro pruebas.

## Jugar en el ordenador

Abre `index.html` en un navegador moderno. El juego incluye todos los recursos necesarios y también funciona desde una carpeta sin conexión. Si recibes el proyecto en ZIP, extráelo primero.

Para probar por HTTP, abre PowerShell en la carpeta del proyecto y ejecuta lo siguiente con Python 3 instalado.

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Visita [http://127.0.0.1:8000/](http://127.0.0.1:8000/). Pulsa Ctrl+C en la terminal para cerrar el servidor.

La sesión dura hasta que reinicias o recargas la página. El sonido empieza apagado. El botón del altavoz lo activa si el navegador dispone de Web Audio. La aplicación respeta la preferencia del dispositivo de reducir el movimiento.

## Antes de publicar

**Revisa la foto y los nombres familiares.** Todo lo que subas a un repositorio público se podrá consultar, incluidas las respuestas y la fotografía. La trama solo oculta la identidad durante el juego. La etiqueta `noindex` tampoco restringe el acceso. Si prefieres omitir la fotografía, cambia la configuración y deja el archivo fuera de la primera subida.

El juego es estático. El radar, el análisis biométrico, los mensajes de la central y la conexión remota son ficticios. La videollamada familiar se realiza por separado. La aplicación no solicita permisos, no guarda el progreso y no utiliza analíticas ni servicios externos.

## Personalizar la misión

Abre [js/config.js](./js/config.js) con un editor de texto y guarda los cambios en UTF-8. Recarga la página para probarlos. Las frases marcadas con doble asterisco se resaltan en el juego.

| Ajuste | Qué controla |
| --- | --- |
| `agent`, `friend`, `partner`, `participants` | Nombres y orden de las fichas. El jugador se excluye de los sospechosos. |
| `date`, `caseId`, `boot`, `ui`, `welcome` | Fecha, expediente, arranque, controles y bienvenida. |
| `tests` | Preguntas, opciones, respuesta, ayudas, errores, hallazgos y resumen de cada prueba. |
| `scan`, `profile`, `report.ranks`, `letter` | Escaneo, ficha final, cinco rangos y mensaje personal. |
| `timing` | Tiempos de las secuencias en milisegundos. |

Conserva las cuatro pruebas en el orden previsto. Si cambias una opción, actualiza el texto asociado en `errors` y revisa que `answer` coincida con una opción. El código de la tercera prueba se calcula con el alfabeto de 26 letras, sin Ñ.

### Fotografía opcional

La foto incluida se carga al desclasificar el expediente. Para cambiarla, copia una imagen JPG, PNG o WebP a `assets/` y edita `photo` en la configuración. Respeta las mayúsculas del nombre del archivo. Por ejemplo, puedes usar `photo: './assets/retrato.jpg'` y `photoPosition: 'center center'` para centrarla. El encuadre actual favorece el lado derecho.

Si escribes `photo: ''`, solo aparecerá la silueta y no se solicitará ninguna imagen. Si el navegador no consigue cargar una foto configurada, se mantiene la silueta. Quitar la ruta del juego deja intacta la foto de la carpeta.

## Subir a GitHub

1. Inicia sesión con la cuenta `sCarlosDev` y [crea un repositorio vacío](https://github.com/new) llamado `secret-santa-protocol`. Con GitHub Free elige visibilidad pública. Deja sin marcar las opciones de README, licencia y .gitignore.
2. En la carpeta donde está `index.html`, abre PowerShell. Si deseas subir la foto incluida, ejecuta la línea `git add assets/fotoCharlyYO.jpeg`. Si vas a jugar con la silueta, omite esa línea y deja `photo` vacío.
3. Revisa la lista de archivos con `git status` antes de confirmar y enviar.

```powershell
git init -b main
git add index.html favicon.svg .nojekyll README.md css js assets/fonts
git add assets/fotoCharlyYO.jpeg
git status
git commit -m "Preparar la misión de Nochebuena"
git remote add origin https://github.com/sCarlosDev/secret-santa-protocol.git
git push -u origin main
```

Si usas otra foto, sustituye su ruta en el comando. Si ya existe un repositorio local, conserva su historial y revisa la rama y el origen mediante `git branch --show-current` y `git remote -v` antes de reutilizar estos pasos.

También puedes usar **Add file → Upload files** en el repositorio. Mantén `index.html`, `favicon.svg`, `.nojekyll`, `README.md`, `css/`, `js/` y `assets/` en la raíz. Sube el contenido de la carpeta una vez extraído el ZIP.

## Activar y comprobar GitHub Pages

1. Abre **Settings → Pages** en el repositorio.
2. En **Build and deployment → Source**, selecciona **Deploy from a branch**.
3. Selecciona la rama **main** y la carpeta **/(root)**. Pulsa **Save**.
4. Consulta **Actions** hasta que termine el despliegue. Vuelve a **Settings → Pages** y abre **Visit site**. Copia la dirección que aparece en el navegador.
5. La dirección prevista es [https://scarlosdev.github.io/secret-santa-protocol/](https://scarlosdev.github.io/secret-santa-protocol/). Comprueba la URL final en una pestaña privada antes de crear la tarjeta. Debes ver el arranque de SCIA y poder completar las cuatro pruebas.

La configuración de publicación se describe en la [guía de GitHub Pages para publicar desde una rama](https://docs.github.com/es/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site). El apartado [Visualización del sitio publicado](https://docs.github.com/es/pages/getting-started-with-github-pages/creating-a-github-pages-site#visualizaci%C3%B3n-del-sitio-publicado) explica dónde encontrar el enlace. Las actualizaciones pueden tardar unos minutos.

## Crear la tarjeta con QR estático

Abre en un navegador el archivo independiente `Tarjeta-QR-Gasti.html` entregado junto al proyecto. Pega la dirección pública comprobada en el campo de la misión. El código se genera en el dispositivo y contiene la URL completa. La tarjeta funciona sin servicios de QR ni suscripciones y se mantiene fuera de la web del juego.

- **Imprimir tarjeta** prepara una tarjeta de 105 × 148 mm. Usa escala 100 %, sin encabezados ni pies de página. En papel grande, recorta por el marco.
- **Guardar QR en PNG** permite usar el código en otro diseño. Conserva el margen blanco alrededor del cuadro.
- Si cambias la URL después de imprimir, genera e imprime el QR de nuevo. Si solo actualizas el contenido en la misma URL, la tarjeta sigue sirviendo.

También puedes crear un código estático desde la opción de compartir la página de un navegador que permita generar QR. Escanea el resultado impreso y comprueba la dirección completa antes de envolver el regalo.

## Ensayo en el teléfono y etiqueta NFC

Para ensayar en una red privada de confianza antes de publicar, conecta el teléfono y el ordenador a la misma Wi-Fi. Usa `ipconfig` para localizar la dirección IPv4 del adaptador de red del ordenador. Desde la raíz de la aplicación ejecuta el siguiente comando, sustituyendo la IP de ejemplo por la tuya.

```powershell
python -m http.server 8000 --bind 192.168.1.25
```

Abre `http://192.168.1.25:8000/` en el teléfono con esa misma IP. Mientras se ejecuta el servidor, otros equipos con acceso a esa dirección podrán ver la carpeta. Cierra el servidor con Ctrl+C al terminar. Para el regalo utiliza siempre la URL pública HTTPS.

Antes de la celebración, abre el QR con la cámara normal del teléfono, prueba en vertical y en horizontal y recorre el juego con sonido apagado. Comprueba los controles inferiores, la foto final y la lectura en voz alta. Prueba también con datos móviles y revisa que la videollamada real funcione en la pantalla a la que mirará Gasti.

Para una etiqueta NFC opcional, usa un teléfono capaz de escribir etiquetas y una aplicación de escritura NFC. Elige un registro NDEF de tipo **URI/URL**, pega la misma URL HTTPS verificada y escríbela en una etiqueta compatible. Léela con otro teléfono antes de pegarla al regalo. Déjala regrabable hasta comprobar el destino y conserva el QR como alternativa.

## Archivos del juego

- `index.html` contiene la entrada y la configuración del navegador.
- `css/styles.css` contiene la tipografía, la portada, la cabecera y las animaciones comunes.
- `css/mission.css` define las cuatro pruebas, el escaneo y el desenlace.
- `js/app.js` controla el flujo, las interacciones y los contadores.
- `js/graphics.js` y `js/effects.js` dibujan la identidad visual, el holograma, las siluetas y la celebración, y sintetizan los sonidos.
- `assets/fonts/` contiene las fuentes locales Manrope, Space Grotesk e IBM Plex Mono con sus licencias SIL Open Font License.
- `.nojekyll` permite servir los archivos estáticos directamente.

La copia independiente `Secret-Santa.html` es una instantánea para jugar sin descomprimir el proyecto. Los cambios en `js/config.js` se aplican al proyecto con `index.html`. La tarjeta y la instantánea se entregan por separado y no requieren publicación.
