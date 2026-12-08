# Estudio «Lo que hago»: la mesa de ideas Lego — diseño

Fecha: 2026-12-08 · Estado: aprobado por Sandra («me gusta! hagamoslo»)

## Intención

El estudio de la home (`#estudio`, «Lo que hago») hoy es otra habitación parecida al salón
(escritorio, pizarra, muro de diplomas, cama, carrito). Sandra quiere que se sienta distinto:
**un primer plano de una mesa de trabajo con muchas construcciones tipo Lego**, y ella sentada
detrás armando. «Aquí tenemos que mostrar ideas»: cada construcción es una idea o un proyecto
real de su CV, y al tocarla se cuenta su historia.

## Objetivos

- Primer plano: la mesa llena la pantalla; cámara baja y cerca (no se ve la habitación).
- Sandra como minifigura Lego a escala humana, sentada detrás de la mesa, armando algo.
- 10 construcciones Lego en la mesa, cada una clicable, con tarjeta (historia + skills + enlace).
- Vida: pequeñas animaciones (barras que crecen, cinta transportadora, robot, foco que titila).
- Hover en PC: la construcción da un saltito. Clic/tap: la cámara se acerca y abre la tarjeta.
- Celular: «Rincones» recorre las construcciones como historias.
- Mismo lenguaje Datrio: cherry, columbia, butter, chocolate, paper; estilo juguete brillante.

## No-objetivos

- No tocar el salón, sus pinturas, el rincón de Puyol ni sus detalles.
- No modelos externos (GLB) ni texturas de Lego reales; nada de logotipos de LEGO.
- No caminar con Puyol en el estudio (ya estaba desactivado).

## Anti-objetivos

- Que se vea como «otra habitación» o como una escena genérica de juguetes sin relación con ella.
- Que vaya lento en celular (demasiados objetos).
- Textos inventados: todo sale del CV ya publicado en Formación.

## Enfoques considerados

1. **Piezas 3D construidas con código en Three.js (elegido).** Bloques con botoncitos
   (studs) hechos con primitivas, dentro de la escena 3D actual. Animable, liviano, mismo estilo.
2. Ilustración plana con zonas clicables: linda pero no es 3D; no se anima.
3. Modelos Lego descargados: licencias, peso y estilo distinto al resto del sitio.

## Diseño

### Escena (`studio-lego.js`, nuevo)
- `makeLegoStudio()` devuelve el `Group` del estudio. `rooms.js#makeStudio()` delega en ella, así
  `universe.js`, `check-living-room.mjs` y el resto siguen igual.
- Unidad Lego: `U=.16` (paso de stud), ladrillo `.192` de alto, placa `.064`.
- Kit de construcción: `brick(w,d,h,color,x,y,z)` en unidades de stud; los studs visibles se
  agrupan en `InstancedMesh` por color y por grupo (pocas llamadas de dibujo).
- Plástico: `MeshStandardMaterial` brillante (roughness ≈ .3).
- Mesa de madera ancha (≈ 11 × 6 unidades), tablero a `y=0`. Detrás, una pared columbia con un
  mosaico de placas que dice «datrio» y un estante con cubetas de piezas.
- Sandra minifig a escala humana detrás de la mesa, al centro: cabeza cilíndrica con studs,
  cabello castaño largo, camisa blanca con un detalle cherry, manos tipo pinza; anima colocar
  una pieza en «La próxima idea». Puyol (el poodle 3D existente) sentado en un puf a su lado.

### Las construcciones (clave → qué es → enlace)
1. `dashboards` — torre de barras que crecen y bajan · Tableros Power BI (Sanat, Bata) → `estudio-powerbi.html`
2. `routes` — placa-mapa con camioncito que recorre una ruta y pines · Inteligencia comercial, rutas, scoring (Sanat, +17 %) → `formacion.html#experiencia`
3. `pricing` — zapato Lego con etiqueta de precio · Pricing y promociones (Bata, +11 %) → `formacion.html#experiencia`
4. `etl` — cinta transportadora: bloques viajan a un cilindro de datos · ETLs y arquitectura de BI → `formacion.html#proyectos`
5. `robot` — robot que saluda · IA y automatizaciones (n8n, agentes) → `herramientas.html`
6. `forecast` — bola de cristal con flecha que sube · Forecasting y reposición predictiva → `guia-negocios.html`
7. `teaching` — mini pizarra con birrete · Docencia UPB → `biblioteca.html`
8. `trackmiau` — gatito Lego con una caja · TrackMiau, sistema de importaciones → `formacion.html#proyectos`
9. `eusebios` — taquilla con reloj · EusebiOS, tickets con SLA → `formacion.html#proyectos`
10. `idea` — bloques sueltos y un foco que titila · La próxima idea → `mailto:` «¿Tienes una idea?»
- Además: clic en la minifig de Sandra → «Hola, soy Sandra» con enlace a `formacion.html`.
- `dog` (Puyol) mantiene su acceso al rincón de Puyol como hoy.

### Interacción (`universe.js`)
- `points.estudio` = posiciones de las construcciones (pins `+` existentes) y los atajos accesibles.
- Clic en el canvas (estudio): raycast a grupos con `userData.legoKey`.
- Hover (puntero fino): raycast → la construcción sube un poco y rebota; cursor `pointer`.
- Abrir: `setShot` hacia la construcción y, ~450 ms después, el diálogo `#details` con kicker,
  título con *em*, texto, chips de skills y botón de enlace. Al cerrar, `resetView()`.
- `enterObject(key)` para las claves Lego abre esa tarjeta (así «Entrar» de Rincones funciona).
- Vista inicial `HOME_VIEW.estudio`: primer plano frontal-bajo (ángulo ≈ .5, elevación ≈ .42).

### Recorridos
- `tour-math.js#STUDIO_CHAPTERS`: `estudio` (plano general de la mesa) → `tableros` → `robot` → `idea`.
  Captions del estudio en `index.html` reescritas para esos tres momentos. `check-tour.mjs` se
  actualiza a los nuevos ids y al plano final.
- `mobile.js#CORNERS.estudio`: las 10 construcciones con sus planos.

### Contenido
- Textos en primera persona, tú, desde el CV publicado (Sanat +17 %, Bata +11 %, UPB, etc.).
- `#intro-text` del estudio y `data` de cada clave actualizados.
- La miniatura `art/card-estudio.webp` (worldbar) se reemplaza por una captura de la nueva mesa.

### Rendimiento y accesibilidad
- Geometrías y materiales compartidos; studs instanciados; sombras como hoy.
- `prefers-reduced-motion`: sin animaciones ni rebotes (la escena queda quieta).
- Todo accesible por los botones atajo existentes (`#object-buttons`) y los pins.

## Verificación
- `check-living-room.mjs`: el estudio construye; existen los 10 grupos `lego-<key>`; todos con
  límites finitos y apoyados sobre la mesa (`min.y ≥ -0.01`); hay datos para cada clave.
- `check-tour.mjs`: nuevos capítulos.
- Navegador: PC y celular, sin errores de consola, clic y hover funcionando, Rincones en celular.

## Decisiones mías (Claude) para revisar
- Lista exacta de 10 construcciones y sus enlaces (arriba).
- Sandra como minifig a escala humana (no diminuta) para que sea protagonista.
- Puyol sentado a su lado en el estudio.
- Clic abre tarjeta en la misma página (no navega a `rincon.html`).
