# Estudio «Lo que hago»: Sandra de espaldas y Datrio OS — diseño

Fecha: 2026-12-08 · Reemplaza: `2026-12-08-estudio-lego-design.md` (Sandra: «esta horrible», «parece una película de terror»).

## Intención
Algo 3D y **bonito**, en el estilo pastel del salón (que a Sandra le encanta). Ella sentada **de espaldas**
frente a su compu; en la pantalla, un escritorio con **carpetitas** que se pueden abrir.

## Objetivos
- Volver al estudio 3D original (`studio-pieces.js`): escritorio, pizarra, diplomas, plantas, Puyol.
- Sandra de espaldas en la silla, frente al monitor (pelo castaño largo, blusa clara), estilo suave
  (cápsulas/esferas, materiales del salón). Sin cara visible. Sin el sprite 2D anterior.
- Monitor más grande con un escritorio «Datrio OS» dibujado (6 carpetas).
- Clic en la pantalla (o pin / atajo / Rincones) → la cámara se acerca por encima del hombro y se
  abre **Datrio OS** a pantalla completa en HTML.
- Carpetas, en este orden exacto: **Tableros, Proyectos, Ideas ML, Fotos, Cursos, Libros**.
- Escritorio de Datrio OS también con «Mi CV.pdf» y un dock (Formación, Escríbeme).

## No-objetivos / anti-objetivos
- Nada de Lego ni figuras tipo juguete; nada «de terror» (sin caras raras: se la ve de espaldas).
- No tocar el salón, sus pinturas ni el rincón de Puyol. No commitear `liquid-glass-demo.html`.

## Enfoques
1. **Escena 3D + Datrio OS en HTML (elegido):** nítido, accesible, funciona en celular.
2. Escritorio dibujado dentro de la textura 3D y clicable por coordenadas: borroso, difícil en celular.
3. CSS3D pegado al monitor: frágil con la cámara ortográfica y el giro.

## Contenido de las carpetas (decisión de Claude salvo Libros: criterio de Sandra)
- **Tableros:** Estudio Power BI, Guía DAX, Paletas, Guía de visualizaciones, historias Sanat y Bata.
- **Proyectos:** TrackMiau, EusebiOS, Kurtos (GitHub), El árbol, Yape business case, Proyectos con estudiantes.
- **Ideas ML:** Predicciones Mundial 2026, Café de Puyol (churn), Forecasting comercial, Rutas y scoring.
- **Fotos:** 7 fotos de Puyol + Entre páginas, En movimiento, Los vínculos (visor con flechas).
- **Cursos:** Docencia UPB, Datrio Academy, De datos a decisiones, Caja de herramientas, Recorrido docente.
- **Libros** («un set de ciencia de datos importantes para la carrera, un par de estoicos, un par sobre
  el universo»): repisa en 3 estantes — McKinney, ISL, Géron, Knaflic, Russo & Ferrari; Marco Aurelio,
  Séneca, Epicteto; Sagan, Hawking, deGrasse Tyson. Cada libro: título, autor, por qué leerlo.

## Interacción
- Ventanas: una a la vez, con barra de título y botón cerrar; Esc cierra ventana y luego el OS.
- Archivos: enlace (misma pestaña; externos en pestaña nueva) o historia dentro de la ventana.
- Celular: OS y ventanas a pantalla completa; carpetas en grilla 3×2.
- Intro del estudio: estudio → compu → pizarra → diplomas. Rincones: compu, pizarra, diplomas.

## Verificación
- `check-living-room.mjs`: estudio construye; existe `os-screen` y `sandra-back` (sobre el piso);
  datos del OS: 6 carpetas en orden, todo enlace interno apunta a un archivo existente, ≥ 11 libros.
- `check-tour.mjs`: capítulos `estudio, compu, pizarra, diplomas`.
- Navegador PC y celular, sin errores de consola.
