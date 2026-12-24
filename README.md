<img src="./portada.svg" width="100%" alt="Eduardo Velásquez · Desarrollo de software e inteligencia artificial · Nicaragua">

<p align="center">
  <a href="mailto:eduemaveze@gmail.com">eduemaveze@gmail.com</a> &nbsp; · &nbsp;
  <a href="https://www.linkedin.com/in/eduardo-velasquez-951ab9248/">LinkedIn</a> &nbsp; · &nbsp;
  <a href="https://github.com/eduardoevz?tab=repositories">Repositorios</a>
</p>

## Sobre mí

Soy Eduardo Velásquez, desarrollador de software especializado en inteligencia artificial y estudiante de Ingeniería en Sistemas en la Universidad Nacional de Ingeniería de Nicaragua.

**¿Qué puede aprender un modelo entrenado solo con CPU?** Esa pregunta guía mi trabajo con CIRYN-1 y Nexora. Entreno modelos pequeños desde cero y construyo las herramientas para examinar sus respuestas, consultar sus fuentes y detectar dónde se equivocan.

También desarrollo aplicaciones web y móviles. En AgroEco me interesa lo que ocurre después de analizar una hoja de café. ¿Cómo encuentra un productor la parcela afectada y sabe qué casos siguen pendientes?

## Proyectos destacados

### [CIRYN-1](https://github.com/eduardoevz/CIRYN-1) · Conversación con fuentes locales

Un modelo bilingüe de 10,62 millones de parámetros que se ejecuta en CPU. En Studio se puede hacer una pregunta en español o inglés, consultar la ficha que el sistema recuperó de su base local y comparar la respuesta con la fuente.

[![CIRYN-1 Studio responde París y muestra la ficha de Francia que usó como contexto.](assets/ciryn-fuentes.jpg)](assets/ciryn-fuentes.jpg)

**Python · PyTorch · SQLite FTS5 · FastAPI** &nbsp; [Curva de entrenamiento](https://github.com/eduardoevz/CIRYN-1/blob/main/Documentacion/assets/ciryn1_pretraining_curve.svg)

### [Nexora](https://github.com/eduardoevz/fullstack-27m) · Código generado en el cursor

En el editor puedo borrar el cuerpo de una función y pedirle a un modelo de 20,45 millones de parámetros que complete el hueco. El código que rodea el cursor sirve de contexto.

[![Editor de Nexora con una función de TypeScript y el fragmento generado resaltado.](assets/nexora.jpg)](assets/nexora.jpg)

En esta ejecución, Nexora completó `sumar` con `return a - b;`. El código es válido en TypeScript, pero falla al sumar. Por eso evalúo por separado la sintaxis y el comportamiento de cada solución.

**Python · PyTorch · TypeScript** &nbsp; [Comparativa de versiones](https://github.com/eduardoevz/fullstack-27m/blob/main/docs/nexora_v1_vs_v2.svg)

### [AgroEco](https://github.com/eduardoevz/AgroEco) · Del diagnóstico al mapa

Un productor puede fotografiar una planta, registrar una posible enfermedad y localizarla en su finca. El mapa permite filtrar los casos por parcela, cultivo y estado para decidir dónde hacer la próxima visita.

[![Mapa de demostración de AgroEco con cuatro focos georreferenciados y filtros de seguimiento.](assets/agro-mapa.jpg)](assets/agro-mapa.jpg)

La demostración incluye cuatro focos. Uno acaba de detectarse, dos siguen en observación y uno está controlado. [Mapa base © OpenStreetMap](https://www.openstreetmap.org/copyright)

**MobileNetV3 · FastAPI · Next.js · Firebase**

### [FinanceWise AI](https://github.com/eduardoevz/financewise-ai) · ¿Por qué cambió la rentabilidad?

La aplicación compara dos períodos contables. El gráfico DuPont separa el efecto del margen, la rotación de activos y el apalancamiento sobre la rentabilidad del patrimonio.

[![Análisis DuPont de Comercial Mirador con el aporte de cada factor a la variación del ROE.](assets/finance.jpg)](assets/finance.jpg)

En el ejemplo ficticio de Comercial Mirador, el margen aportó 4,19 puntos porcentuales. Los otros factores absorbieron casi toda la mejora y la rentabilidad pasó del 30,00 % al 30,11 %.

**Next.js · Firebase · Gemini** &nbsp; [Abrir la aplicación](https://financewise-ai.vercel.app/) · [Probar con Excel](https://github.com/eduardoevz/financewise-ai#prueba-guiada-con-el-excel-de-ejemplo)

### [Cora](https://github.com/eduardoevz/Cora) · Salud femenina en Android

Cora adapta el seguimiento a la etapa de vida y las prioridades de cada usuaria. En estas pantallas de la versión 3.0.0, una usuaria ficticia configura su perfil en modo local y elige registrar su ciclo y sus chequeos preventivos.

<p align="center">
  <a href="assets/cora.png"><img src="assets/cora.png" width="32%" alt="Selección de la etapa de vida en Cora para Android"></a>
  &nbsp;
  <a href="assets/cora-prioridades.png"><img src="assets/cora-prioridades.png" width="32%" alt="Selección de prioridades de seguimiento con un perfil ficticio"></a>
</p>

**Flutter · Dart · FastAPI** &nbsp; [Versión para Android](https://github.com/eduardoevz/Cora/releases/tag/v3.0.0)

## Tecnologías

<picture>
  <source media="(max-width: 760px)" srcset="./tecnologias-movil.svg">
  <img width="100%" src="./tecnologias.svg" alt="Lenguajes y herramientas por área. Python, TypeScript, JavaScript, Dart, Java, C, PyTorch, Gemini, React, Next.js, Flutter, Expo, FastAPI, Node.js, Firebase, PostgreSQL, Supabase, Git y Vercel.">
</picture>

## Actividad y lenguajes

[![Distribución de lenguajes por bytes y total histórico de commits en las ramas de mis repositorios autorizados.](https://eduardoevz-actividad.vercel.app/api/actividad?v=2)](https://eduardoevz-actividad.vercel.app/api/actividad)

Cuento cada commit mío una vez, aunque aparezca en varias ramas. Los porcentajes representan los bytes de código que GitHub detecta en las ramas predeterminadas de mis repositorios públicos y privados. [Consultar el último recuento](https://eduardoevz-actividad.vercel.app/api/actividad)

### Rachas y contribuciones

<p align="center">
  <img width="540" src="https://github-readme-streak-stats.herokuapp.com/?user=eduardoevz&amp;theme=transparent&amp;hide_border=true&amp;locale=es&amp;background=111923&amp;ring=89AACB&amp;fire=89AACB&amp;currStreakLabel=E1E7EF&amp;currStreakNum=E1E7EF&amp;sideNums=E1E7EF&amp;sideLabels=E1E7EF&amp;dates=AABBCD" alt="Contribuciones, racha actual y racha más larga según el calendario de GitHub">
</p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/eduardoevz/eduardoevz/output/github-contribution-grid-snake-dark.svg">
  <img width="100%" src="https://raw.githubusercontent.com/eduardoevz/eduardoevz/output/github-contribution-grid-snake.svg" alt="Una serpiente recorre mi calendario de contribuciones de GitHub">
</picture>

<p align="center">¿Trabajas con modelos pequeños o IA aplicada? <a href="mailto:eduemaveze@gmail.com">Escríbeme</a></p>
<p align="center"><sub>Iconos de <a href="https://simpleicons.org/">Simple Icons</a></sub></p>
