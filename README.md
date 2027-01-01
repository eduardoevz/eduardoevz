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

¿Cuánto puede aprender un modelo entrenado solo con CPU? Con **CIRYN-1** investigo cómo rastrear las fuentes de una respuesta. Con **Cora** acompaño la salud de la mujer, incluso cuando el teléfono funciona sin conexión. También desarrollo Nexora, AgroEco, FinanceWise AI y Volcanic-2026.

<a href="#proyectos"><img width="100%" src="https://raw.githubusercontent.com/eduardoevz/eduardoevz/output/mission.svg" alt="Current mission · Proyecto destacado con el push público más reciente"></a>

<a name="proyectos"></a>
## `04` LEVEL SELECT　/　Proyectos

<p>
  <a href="#ciryn">CIRYN-1</a> ·
  <a href="#cora">Cora</a> ·
  <a href="#nexora">Nexora</a> ·
  <a href="#agroeco">AgroEco</a> ·
  <a href="#financewise">FinanceWise AI</a> ·
  <a href="#volcanic">Volcanic-2026</a>
</p>

<a id="ciryn" name="ciryn"></a>

# [CIRYN-1](https://github.com/eduardoevz/CIRYN-1)　<sub>`LV.1`</sub>

*Asistente bilingüe que responde en español o inglés y cita la ficha local de cada respuesta.*

`Python · PyTorch · FastAPI · Next.js · SQLite FTS5`

Con Mini-RAG activado, la precisión factual combinada fue **85,0 %** (17/20) en `EXP-15-EVAL-V1_1-FINAL`. El modelo tiene 10,62 millones de parámetros, entrenado en un portátil sin GPU, e infiere a **118 tok/s** en CPU.

<p align="center">
  <a href="https://portfolio-eduardo-velasquez.vercel.app/#ciryn"><img width="100%" src="./assets/videos/ciryn.webp" alt="Video stop-motion de CIRYN-1: el modelo bilingüe responde una pregunta y cita la fuente local que consultó."></a>
</p>

<p align="center">
  <a href="https://portfolio-eduardo-velasquez.vercel.app/#ciryn">Ver video y capturas</a>
  ·
  <a href="./assets/videos/ciryn.mp4">MP4</a>
  ·
  <a href="https://github.com/eduardoevz/CIRYN-1">Código</a>
</p>

<details>
<summary>Ver capturas</summary>

CIRYN-1 Studio, con Next.js y FastAPI, busca en una base SQLite FTS5 de 25.272 fichas y muestra la cita cuando hay evidencia. La inferencia corre en local, sin API externa.

<p><img loading="lazy" width="100%" src="./assets/ciryn.jpg" alt="CIRYN-1 Studio responde cuál es la capital de Francia."></p>

<p><img loading="lazy" width="100%" src="./assets/ciryn-fuentes.jpg" alt="CIRYN-1 Studio muestra la fuente local de la respuesta."></p>

<p><a href="./assets/ciryn.jpg">01 Conversación</a> · <a href="./assets/ciryn-fuentes.jpg">02 Fuentes</a></p>

</details>

---

<a id="cora" name="cora"></a>

# [Cora](https://github.com/eduardoevz/Cora)　<sub>`LV.2`</sub>

*App móvil que acompaña la salud de la mujer y sigue usable cuando el teléfono funciona sin conexión.*

`Flutter · Dart · FastAPI · PostgreSQL · Gemini`

Adapta paneles y seguimiento a **7 etapas de vida**. Los signos de alarma pasan por un triaje determinista antes de cualquier consulta al modelo. La versión publicada es **v3.0.0**, con APK para Android 8.0 o superior.

<p align="center">
  <a href="https://portfolio-eduardo-velasquez.vercel.app/#cora"><img width="100%" src="./assets/videos/cora.webp" alt="Video stop-motion de Cora: se elige la etapa de vida y las prioridades de seguimiento, incluso sin conexión."></a>
</p>

<p align="center">
  <a href="https://portfolio-eduardo-velasquez.vercel.app/#cora">Ver video y capturas</a>
  ·
  <a href="./assets/videos/cora.mp4">MP4</a>
  ·
  <a href="https://github.com/eduardoevz/Cora">Código</a>
  ·
  <a href="https://github.com/eduardoevz/Cora/releases/tag/v3.0.0">Android</a>
</p>

<details>
<summary>Ver capturas</summary>

Cora adapta paneles, algoritmos y vocabulario a 7 etapas de vida, de la adolescencia a la plenitud sénior. La persistencia local usa Drift; el backend, FastAPI y PostgreSQL.

<p align="center">
  <img loading="lazy" width="280" src="./assets/cora.jpg" alt="Cora: elección de etapa de vida con un perfil ficticio.">
</p>

<p align="center">
  <img loading="lazy" width="280" src="./assets/cora-prioridades.jpg" alt="Cora: selección de prioridades de seguimiento.">
</p>

<p><a href="./assets/cora.jpg">01 Etapa de vida</a> · <a href="./assets/cora-prioridades.jpg">02 Prioridades</a></p>

</details>

---

<a id="nexora" name="nexora"></a>

# [Nexora](https://github.com/eduardoevz/nexora)　<sub>`LV.3`</sub>

*Editor local que completa el código y rellena el hueco donde está el cursor.*

`Python · PyTorch · HTML · CSS · JavaScript`

En fragmentos de 512 tokens, la sintaxis estricta de `fullstack-27m` v2 llegó a **72 %**. La inferencia en CPU midió **104 tok/s** con caché KV.

<details>
<summary>Ver detalles, video y capturas</summary>

Nexora es la interfaz web del modelo de código de 20,45 millones de parámetros, entrenado desde cero en la CPU de un portátil. Completa al final del archivo y rellena en el cursor para React, Next.js, TypeScript, JavaScript, Node o Python.

<p align="center">
  <a href="https://portfolio-eduardo-velasquez.vercel.app/#nexora"><img loading="lazy" width="100%" src="./assets/videos/nexora.webp" alt="Video stop-motion de Nexora: el editor propone código en el cursor y cada propuesta se revisa antes de probarla."></a>
</p>

<p align="center">
  <a href="https://portfolio-eduardo-velasquez.vercel.app/#nexora">Ver video y capturas</a>
  ·
  <a href="./assets/videos/nexora.mp4">MP4</a>
</p>

<p><img loading="lazy" width="100%" src="./assets/nexora.jpg" alt="Editor de Nexora con una función TypeScript lista para completar."></p>

<p><img loading="lazy" width="100%" src="./assets/editor.jpg" alt="Nexora rellena el cuerpo de una función en el cursor."></p>

<p><img loading="lazy" width="100%" src="./assets/ficha.jpg" alt="Ficha del modelo fullstack-27m v2 con resultados medidos."></p>

<p><a href="./assets/nexora.jpg">01 Editor</a> · <a href="./assets/editor.jpg">02 Generación</a> · <a href="./assets/ficha.jpg">03 Modelo</a></p>

</details>

<p><a href="https://github.com/eduardoevz/nexora">Código</a></p>

---

<a id="agroeco" name="agroeco"></a>

# [AgroEco](https://github.com/eduardoevz/AgroEco)　<sub>`LV.4`</sub>

*Diagnóstico asistido de cultivos y mapa de brotes para el trabajo de campo.*

`Next.js · FastAPI · PyTorch · MobileNetV3 · Gemini · Firebase`

El catálogo documentado cubre **6 cultivos** y **20 patologías**. Cada foco queda ubicado con GPS sobre OpenStreetMap.

<details>
<summary>Ver detalles, video y capturas</summary>

AgroEco analiza la foto según el órgano —hoja, tallo o fruto— y sigue el caso de detectado a resuelto. El backend incluye 7 pruebas automáticas con Pytest.

<p align="center">
  <a href="https://portfolio-eduardo-velasquez.vercel.app/#agroeco"><img loading="lazy" width="100%" src="./assets/videos/agroeco.webp" alt="Video stop-motion de AgroEco: el mapa epidemiológico muestra dónde están los brotes del cultivo."></a>
</p>

<p align="center">
  <a href="https://portfolio-eduardo-velasquez.vercel.app/#agroeco">Ver video y capturas</a>
  ·
  <a href="./assets/videos/agroeco.mp4">MP4</a>
</p>

<p><img loading="lazy" width="100%" src="./assets/panel.jpg" alt="Panel de AgroEco con datos de demostración."></p>

<p><img loading="lazy" width="100%" src="./assets/agro-mapa.jpg" alt="Mapa epidemiológico de brotes en AgroEco."></p>

<p><img loading="lazy" width="100%" src="./assets/agro.jpg" alt="Focos georreferenciados en el mapa de AgroEco."></p>

<p><a href="./assets/panel.jpg">01 Panel</a> · <a href="./assets/agro-mapa.jpg">02 Mapa</a> · <a href="./assets/agro.jpg">03 Focos</a> · <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap</a></p>

</details>

<p><a href="https://github.com/eduardoevz/AgroEco">Código</a></p>

---

<a id="financewise" name="financewise"></a>

# [FinanceWise AI](https://github.com/eduardoevz/financewise-ai)　<sub>`LV.5`</sub>

*Compara dos períodos contables y explica qué movió la rentabilidad.*

`Next.js · TypeScript · Firebase · Genkit · Gemini`

En el Excel de Comercial Mirador, el ROE pasa de **30,00 %** en 2024 a **30,11 %** en 2025: la mejora del margen neto compensó la rotación de activos y el apalancamiento.

<details>
<summary>Ver detalles, video y capturas</summary>

La app carga el balance general y el estado de resultados, comprueba que el balance cuadre y exporta el informe en Excel, Word o PDF. La desarrollé junto con Francisco Pilarte.

<p align="center">
  <a href="https://portfolio-eduardo-velasquez.vercel.app/#financewise"><img loading="lazy" width="100%" src="./assets/videos/financewise.webp" alt="Video stop-motion de FinanceWise AI: se carga el Excel, se valida el balance y se analiza el cambio de rentabilidad."></a>
</p>

<p align="center">
  <a href="https://portfolio-eduardo-velasquez.vercel.app/#financewise">Ver video y capturas</a>
  ·
  <a href="./assets/videos/financewise.mp4">MP4</a>
</p>

<p><img loading="lazy" width="100%" src="./assets/panel-finanzas.jpg" alt="Panel de carga de FinanceWise AI."></p>

<p><img loading="lazy" width="100%" src="./assets/excel.jpg" alt="Validación del balance a partir del Excel de ejemplo."></p>

<p><img loading="lazy" width="100%" src="./assets/finance.jpg" alt="Gráfico DuPont del análisis de Comercial Mirador."></p>

<p><a href="./assets/panel-finanzas.jpg">01 Panel</a> · <a href="./assets/excel.jpg">02 Excel</a> · <a href="./assets/finance.jpg">03 Análisis</a></p>

</details>

<p><a href="https://github.com/eduardoevz/financewise-ai">Código</a> · <a href="https://financewise-ai.vercel.app/">Demo</a></p>

---

<a id="volcanic" name="volcanic"></a>

# [Volcanic-2026](https://github.com/eduardoevz/Volcanic-2026)　<sub>`LV.6`</sub>

*Cora del Hackathon Nicaragua 2026, adaptada a la etapa de vida que declara la usuaria.*

`React Native · Expo · TypeScript · Supabase · Gemini`

El repositorio documenta **22 suites Jest / 142 tests** y Row Level Security en más de 25 tablas.

<details>
<summary>Ver detalles, video y capturas</summary>

El calendario, la biblioteca educativa y el asistente se adaptan a la etapa declarada. Cada superficie clínica indica que el contenido no es un diagnóstico, y el asistente con Gemini cita fuentes de la biblioteca y deriva ante señales de alerta.

<p align="center">
  <a href="https://portfolio-eduardo-velasquez.vercel.app/#volcanic"><img loading="lazy" width="100%" src="./assets/videos/volcanic.webp" alt="Video stop-motion de Volcanic-2026: inicio y calendario para seguir el ciclo según la etapa de vida."></a>
</p>

<p align="center">
  <a href="https://portfolio-eduardo-velasquez.vercel.app/#volcanic">Ver video y capturas</a>
  ·
  <a href="./assets/videos/volcanic.mp4">MP4</a>
</p>

<p align="center">
  <img loading="lazy" width="280" src="./assets/volcanic-etapa.jpg" alt="Cora del hackathon: elección de etapa de vida.">
</p>

<p align="center">
  <img loading="lazy" width="280" src="./assets/volcanic-home.jpg" alt="Cora del hackathon: inicio con fase del ciclo y registro de ánimo.">
</p>

<p align="center">
  <img loading="lazy" width="280" src="./assets/volcanic-calendario.jpg" alt="Cora del hackathon: calendario de septiembre 2026.">
</p>

<p><a href="./assets/volcanic-etapa.jpg">01 Etapa</a> · <a href="./assets/volcanic-home.jpg">02 Inicio</a> · <a href="./assets/volcanic-calendario.jpg">03 Calendario</a></p>

</details>

<p><a href="https://github.com/eduardoevz/Volcanic-2026">Código</a> · <a href="https://github.com/eduardoevz/Volcanic-2026/blob/main/releases/Cora-release-2026-08-26.apk">Android</a></p>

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
