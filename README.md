<a name="inicio"></a>
<a href="#proyectos"><img width="100%" src="./portada.svg" alt="Eduardo Velásquez · Software e IA aplicada en Nicaragua. Press Start para ir a los proyectos."></a>

<p align="center">
  <a href="#proyectos"><kbd>▶ Proyectos</kbd></a> &nbsp;
  <a href="#inventario"><kbd>▦ Tecnologías</kbd></a> &nbsp;
  <a href="https://portfolio-eduardo-velasquez.vercel.app/"><kbd>▣ Portafolio</kbd></a> &nbsp;
  <a href="#contacto"><kbd>✉ Contacto</kbd></a>
</p>

<img width="100%" src="./arcade/terminal.svg" alt="Player profile · Eduardo · whoami">

Soy **Eduardo Velásquez**, desarrollador de software especializado en inteligencia artificial. Estudio Ingeniería en Sistemas en la Universidad Nacional de Ingeniería de Nicaragua.

¿Cuánto puede aprender un modelo entrenado solo con CPU? Con **CIRYN-1** investigo cómo rastrear las fuentes de una respuesta. Con **Nexora** exploro cómo completar código justo donde estoy escribiendo. También desarrollo aplicaciones para la agricultura, las finanzas y la salud, incluido **Volcanic-2026**, el proyecto de Cora para el Hackathon Nicaragua 2026.

<a href="#ciryn"><img width="100%" src="https://raw.githubusercontent.com/eduardoevz/eduardoevz/output/mission.svg" alt="Current mission · Proyecto destacado con el push público más reciente"></a>

<a name="proyectos"></a>
## `04` LEVEL SELECT　/　Proyectos

<p>
  <a href="#ciryn">CIRYN-1</a> ·
  <a href="#nexora">Nexora</a> ·
  <a href="#agroeco">AgroEco</a> ·
  <a href="#financewise">FinanceWise AI</a> ·
  <a href="#cora">Cora</a> ·
  <a href="#volcanic">Volcanic-2026</a>
</p>

<a id="ciryn" name="ciryn"></a>
<sub>`LV.1`</sub>

### CIRYN-1

*Asistente bilingüe que responde en español o inglés y cita la fuente local de cada respuesta.*

CIRYN-1 es un modelo de lenguaje de 10,62 millones de parámetros, con tokenizador propio y Mini-RAG local, diseñado y entrenado desde cero en un portátil sin GPU. Sirve para conversar sin depender de una API externa y para ver la ficha de la que sale la respuesta. CIRYN-1 Studio, con Next.js y FastAPI, busca en una base SQLite FTS5 y muestra la cita cuando hay evidencia.

- **Problema:** Un modelo pequeño, entrenado solo con CPU, olvida hechos y no muestra de dónde sale cada respuesta.
- **Solución:** Asistente bilingüe español/inglés que consulta una base local y cita la fuente cuando hay evidencia.
- **Stack:** `Python · PyTorch · FastAPI · Next.js · SQLite FTS5`
- **Qué hice:** Diseñé, entrené y medí CIRYN-1 desde cero en un portátil sin GPU: tokenizador, Transformer, Mini-RAG local y CIRYN-1 Studio.
- **Resultado:** Con Mini-RAG activado, la precisión factual combinada fue **85,0 %** (17/20) en la evaluación `EXP-15-EVAL-V1_1-FINAL`. El modelo tiene 10,62 millones de parámetros.

<p align="center">
  <a href="https://portfolio-eduardo-velasquez.vercel.app/#ciryn"><img width="100%" src="./assets/videos/ciryn.gif" alt="Video stop-motion de CIRYN-1: el modelo bilingüe responde una pregunta y cita la fuente local que consultó."></a>
</p>

<p align="center">
  <a href="https://portfolio-eduardo-velasquez.vercel.app/#ciryn">Ver video y capturas</a>
  ·
  <a href="./assets/videos/ciryn.mp4">MP4</a>
</p>

<details>
<summary>Ver capturas</summary>

<p><img width="100%" src="./assets/ciryn.jpg" alt="CIRYN-1 Studio responde cuál es la capital de Francia."></p>

<p><img width="100%" src="./assets/ciryn-fuentes.jpg" alt="CIRYN-1 Studio muestra la fuente local de la respuesta."></p>

<p><a href="./assets/ciryn.jpg">01 Conversación</a> · <a href="./assets/ciryn-fuentes.jpg">02 Fuentes</a> · <a href="https://github.com/eduardoevz/CIRYN-1">Código</a></p>

</details>

[Código](https://github.com/eduardoevz/CIRYN-1)

---

<a id="nexora" name="nexora"></a>
<sub>`LV.2`</sub>

### Nexora

*Editor local que completa el código y rellena el hueco donde está el cursor.*

Nexora es la interfaz web del modelo `fullstack-27m` v2, un modelo de código de 20,45 millones de parámetros entrenado desde cero en la CPU de un portátil. Está pensada para quien escribe React, Next.js, TypeScript, JavaScript, Node o Python y quiere una sugerencia en el punto exacto de edición. El servidor local transmite la generación y el editor, en HTML, CSS y JavaScript, ofrece completar al final del archivo y rellenar en el cursor.

- **Problema:** Completar o rellenar código en el cursor suele exigir un modelo grande o una GPU.
- **Solución:** Modelo de código de 20,45 millones de parámetros, con autocompletado y relleno en el cursor, servido en un editor web local.
- **Stack:** `Python · PyTorch · HTML · CSS · JavaScript`
- **Qué hice:** Entrené `fullstack-27m` desde cero en CPU y construí Nexora, la interfaz local para completar y rellenar código.
- **Resultado:** En fragmentos de 512 tokens, la sintaxis estricta de la versión 2 llegó a **72 %**. La inferencia en CPU midió **104 tok/s** con caché KV.

<p align="center">
  <a href="https://portfolio-eduardo-velasquez.vercel.app/#nexora"><img width="100%" src="./assets/videos/nexora.gif" alt="Video stop-motion de Nexora: el editor propone código en el cursor y cada propuesta se revisa antes de probarla."></a>
</p>

<p align="center">
  <a href="https://portfolio-eduardo-velasquez.vercel.app/#nexora">Ver video y capturas</a>
  ·
  <a href="./assets/videos/nexora.mp4">MP4</a>
</p>

<details>
<summary>Ver capturas</summary>

<p><img width="100%" src="./assets/nexora.jpg" alt="Editor de Nexora con una función TypeScript lista para completar."></p>

<p><img width="100%" src="./assets/editor.jpg" alt="Nexora rellena el cuerpo de una función en el cursor."></p>

<p><img width="100%" src="./assets/ficha.jpg" alt="Ficha del modelo fullstack-27m v2 con resultados medidos."></p>

<p><a href="./assets/nexora.jpg">01 Editor</a> · <a href="./assets/editor.jpg">02 Generación</a> · <a href="./assets/ficha.jpg">03 Modelo</a> · <a href="https://github.com/eduardoevz/nexora">Código</a></p>

</details>

[Código](https://github.com/eduardoevz/nexora)

---

<a id="agroeco" name="agroeco"></a>
<sub>`LV.3`</sub>

### AgroEco

*Diagnóstico asistido de cultivos y mapa de brotes para el trabajo de campo.*

AgroEco es una plataforma para productores, cooperativas y técnicos que reconoce posibles enfermedades del cultivo y registra dónde aparece el foco. Analiza la foto según el órgano —hoja, tallo o fruto— con MobileNetV3 y Gemini, y ubica el caso con GPS sobre un mapa de OpenStreetMap. El seguimiento va de detectado a resuelto, y el catálogo documentado cubre 6 cultivos y 20 patologías.

- **Problema:** En campo, un brote se diagnostica tarde y casi nunca queda ubicado en un mapa.
- **Solución:** Plataforma que reconoce posibles enfermedades del cultivo y registra el foco con GPS sobre OpenStreetMap.
- **Stack:** `Next.js · FastAPI · PyTorch · MobileNetV3 · Gemini · Firebase`
- **Qué hice:** Construí el diagnóstico asistido, el mapa de brotes y el panel de seguimiento para productores y técnicos.
- **Resultado:** El catálogo documentado cubre **6 cultivos** y **20 patologías**. El backend incluye 7 pruebas automáticas con Pytest.

<p align="center">
  <a href="https://portfolio-eduardo-velasquez.vercel.app/#agroeco"><img width="100%" src="./assets/videos/agroeco.gif" alt="Video stop-motion de AgroEco: el mapa epidemiológico muestra dónde están los brotes del cultivo."></a>
</p>

<p align="center">
  <a href="https://portfolio-eduardo-velasquez.vercel.app/#agroeco">Ver video y capturas</a>
  ·
  <a href="./assets/videos/agroeco.mp4">MP4</a>
</p>

<details>
<summary>Ver capturas</summary>

<p><img width="100%" src="./assets/panel.jpg" alt="Panel de AgroEco con datos de demostración."></p>

<p><img width="100%" src="./assets/agro-mapa.jpg" alt="Mapa epidemiológico de brotes en AgroEco."></p>

<p><img width="100%" src="./assets/agro.jpg" alt="Focos georreferenciados en el mapa de AgroEco."></p>

<p><a href="./assets/panel.jpg">01 Panel</a> · <a href="./assets/agro-mapa.jpg">02 Mapa</a> · <a href="./assets/agro.jpg">03 Focos</a> · <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap</a> · <a href="https://github.com/eduardoevz/AgroEco">Código</a></p>

</details>

[Código](https://github.com/eduardoevz/AgroEco)

---

<a id="financewise" name="financewise"></a>
<sub>`LV.4`</sub>

### FinanceWise AI

*Compara dos períodos contables y explica qué movió la rentabilidad.*

FinanceWise AI carga el balance general y el estado de resultados, comprueba que el balance cuadre y compara dos períodos para mostrar cambios en liquidez, endeudamiento y rentabilidad. El desglose DuPont separa la variación del ROE en margen, rotación de activos y apalancamiento, y el informe se exporta en Excel, Word o PDF. La desarrollé junto con Francisco Pilarte.

- **Problema:** Comparar dos períodos contables a mano oculta qué factor movió la rentabilidad.
- **Solución:** Carga estados financieros, valida el balance y desglosa el ROE con DuPont entre margen, rotación y apalancamiento.
- **Stack:** `Next.js · TypeScript · Firebase · Genkit · Gemini`
- **Qué hice:** Desarrollé la aplicación junto con Francisco Pilarte: importación, validación, análisis e informe exportable.
- **Resultado:** En el Excel de ejemplo de Comercial Mirador, el ROE pasa de **30,00 %** en 2024 a **30,11 %** en 2025.

<p align="center">
  <a href="https://portfolio-eduardo-velasquez.vercel.app/#financewise"><img width="100%" src="./assets/videos/financewise.gif" alt="Video stop-motion de FinanceWise AI: se carga el Excel, se valida el balance y se analiza el cambio de rentabilidad."></a>
</p>

<p align="center">
  <a href="https://portfolio-eduardo-velasquez.vercel.app/#financewise">Ver video y capturas</a>
  ·
  <a href="./assets/videos/financewise.mp4">MP4</a>
</p>

<details>
<summary>Ver capturas</summary>

<p><img width="100%" src="./assets/panel-finanzas.jpg" alt="Panel de carga de FinanceWise AI."></p>

<p><img width="100%" src="./assets/excel.jpg" alt="Validación del balance a partir del Excel de ejemplo."></p>

<p><img width="100%" src="./assets/finance.jpg" alt="Gráfico DuPont del análisis de Comercial Mirador."></p>

<p><a href="./assets/panel-finanzas.jpg">01 Panel</a> · <a href="./assets/excel.jpg">02 Excel</a> · <a href="./assets/finance.jpg">03 Análisis</a> · <a href="https://github.com/eduardoevz/financewise-ai">Código</a> · <a href="https://financewise-ai.vercel.app/">Demo</a></p>

</details>

[Código](https://github.com/eduardoevz/financewise-ai) · [Demo](https://financewise-ai.vercel.app/)

---

<a id="cora" name="cora"></a>
<sub>`LV.5`</sub>

### Cora

*App móvil que acompaña la salud de la mujer, incluso sin conexión.*

Cora es una aplicación Flutter offline-first que adapta paneles, algoritmos y vocabulario a 7 etapas de vida, de la adolescencia a la plenitud sénior. Cada registro se guarda primero en el dispositivo y se sincroniza después, de modo que el seguimiento funciona sin red. Los signos de alarma pasan por un triaje determinista antes de cualquier consulta al modelo, y la versión publicada es v3.0.0 para Android 8.0 o superior.

- **Problema:** El seguimiento de salud femenina suele ser un calendario genérico y depende de estar en línea.
- **Solución:** App móvil offline-first que adapta ciclo, chequeos y alertas a 7 etapas de vida.
- **Stack:** `Flutter · Dart · FastAPI · PostgreSQL · Gemini`
- **Qué hice:** Construí la app Flutter y el backend para el seguimiento longitudinal, con persistencia local y sincronización posterior.
- **Resultado:** La versión publicada es **v3.0.0**, con APK oficial para Android 8.0 o superior.

<p align="center">
  <a href="https://portfolio-eduardo-velasquez.vercel.app/#cora"><img width="100%" src="./assets/videos/cora.gif" alt="Video stop-motion de Cora: se elige la etapa de vida y las prioridades de seguimiento, incluso sin conexión."></a>
</p>

<p align="center">
  <a href="https://portfolio-eduardo-velasquez.vercel.app/#cora">Ver video y capturas</a>
  ·
  <a href="./assets/videos/cora.mp4">MP4</a>
</p>

<details>
<summary>Ver capturas</summary>

<p align="center">
  <img width="280" src="./assets/cora.jpg" alt="Cora: elección de etapa de vida con un perfil ficticio.">
</p>

<p align="center">
  <img width="280" src="./assets/cora-prioridades.jpg" alt="Cora: selección de prioridades de seguimiento.">
</p>

<p><a href="./assets/cora.jpg">01 Etapa de vida</a> · <a href="./assets/cora-prioridades.jpg">02 Prioridades</a> · <a href="https://github.com/eduardoevz/Cora">Código</a> · <a href="https://github.com/eduardoevz/Cora/releases/tag/v3.0.0">Android</a></p>

</details>

[Código](https://github.com/eduardoevz/Cora) · [Android](https://github.com/eduardoevz/Cora/releases/tag/v3.0.0)

---

<a id="volcanic" name="volcanic"></a>
<sub>`LV.6`</sub>

### Volcanic-2026

*Cora del Hackathon Nicaragua 2026, adaptada a la etapa de vida que declara la usuaria.*

Volcanic-2026 es Cora, una app Expo y React Native pensada para acompañar la salud de mujeres nicaragüenses. El calendario, la biblioteca educativa y el asistente se adaptan a la etapa declarada, y cada superficie clínica muestra que el contenido no es un diagnóstico. El backend en Supabase aplica Row Level Security, y el asistente con Gemini cita fuentes de la biblioteca y deriva ante señales de alerta.

- **Problema:** Muchas apps de salud femenina están en inglés y no se adaptan al contexto nicaragüense ni a la etapa de vida.
- **Solución:** Cora, app Expo/React Native para el Hackathon Nicaragua 2026, personaliza ciclo, biblioteca y asistente según la etapa declarada.
- **Stack:** `React Native · Expo · TypeScript · Supabase · Gemini`
- **Qué hice:** Construí la app, el backend en Supabase con Row Level Security y el asistente con guardarraíles que no diagnostican.
- **Resultado:** El repositorio documenta **22 suites Jest / 142 tests** y RLS en más de 25 tablas.

<p align="center">
  <a href="https://portfolio-eduardo-velasquez.vercel.app/#volcanic"><img width="100%" src="./assets/videos/volcanic.gif" alt="Video stop-motion de Volcanic-2026: inicio y calendario para seguir el ciclo según la etapa de vida."></a>
</p>

<p align="center">
  <a href="https://portfolio-eduardo-velasquez.vercel.app/#volcanic">Ver video y capturas</a>
  ·
  <a href="./assets/videos/volcanic.mp4">MP4</a>
</p>

<details>
<summary>Ver capturas</summary>

<p align="center">
  <img width="280" src="./assets/volcanic-etapa.jpg" alt="Cora del hackathon: elección de etapa de vida.">
</p>

<p align="center">
  <img width="280" src="./assets/volcanic-home.jpg" alt="Cora del hackathon: inicio con fase del ciclo y registro de ánimo.">
</p>

<p align="center">
  <img width="280" src="./assets/volcanic-calendario.jpg" alt="Cora del hackathon: calendario de septiembre 2026.">
</p>

<p><a href="./assets/volcanic-etapa.jpg">01 Etapa</a> · <a href="./assets/volcanic-home.jpg">02 Inicio</a> · <a href="./assets/volcanic-calendario.jpg">03 Calendario</a> · <a href="https://github.com/eduardoevz/Volcanic-2026">Código</a> · <a href="https://github.com/eduardoevz/Volcanic-2026/blob/main/releases/Cora-release-2026-08-26.apk">Android</a></p>

</details>

[Código](https://github.com/eduardoevz/Volcanic-2026) · [Android](https://github.com/eduardoevz/Volcanic-2026/blob/main/releases/Cora-release-2026-08-26.apk)

<a name="inventario"></a>
## `05` INVENTORY　/　Tecnologías

<picture>
  <source media="(max-width: 760px)" srcset="./tecnologias-movil.svg">
  <img width="100%" src="./tecnologias.svg" alt="Lenguajes y herramientas por área. Python, TypeScript, JavaScript, Dart, Java, C, PyTorch, Gemini, Transformers, Mini-RAG, MobileNetV3, React, Next.js, HTML, CSS, Flutter, React Native, Expo, FastAPI, Node.js, Firebase, PostgreSQL, Supabase, Git, GitHub y Vercel.">
</picture>

<p align="right"><sub>Iconos de <a href="https://simpleicons.org/">Simple Icons</a></sub></p>

<img width="100%" src="https://raw.githubusercontent.com/eduardoevz/eduardoevz/output/console.svg" alt="Snake.exe · Una serpiente recorre mi calendario de contribuciones">

<a name="contacto"></a>
## `07` CONTACT　/　Contacto

<p align="center">
  <a href="mailto:eduemaveze@gmail.com"><kbd>✉ Correo</kbd></a> &nbsp;
  <a href="https://www.linkedin.com/in/eduardo-velasquez-951ab9248/"><kbd>in LinkedIn</kbd></a> &nbsp;
  <a href="https://github.com/eduardoevz?tab=repositories"><kbd>⌘ GitHub</kbd></a> &nbsp;
  <a href="https://portfolio-eduardo-velasquez.vercel.app/"><kbd>▣ Portafolio</kbd></a>
</p>

<a href="#inicio"><img width="100%" src="./arcade/fin.svg" alt="Stage Clear · Thanks for visiting · Play again · Volver al inicio"></a>
