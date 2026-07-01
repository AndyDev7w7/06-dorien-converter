# Dorien Converter

Conversor de unidades y monedas con tasas reales cuando la API responde y fallback demo.

## Que demuestra tecnicamente
Logica de conversion, validaciones, fetch async, fallback y pruebas unitarias.

## Features
- Flujo principal funcional de punta a punta.
- Manejo de errores con mensajes claros.
- UI responsive o CLI usable, segun el caso.
- Datos locales, mock o SQLite para que el proyecto no dependa de servicios fragiles.
- Documentacion en `docs/project-notes.md` y `docs/technical-overview.md`.

## Tecnologias
HTML, CSS, JavaScript modules, Frankfurter API

## Instalacion
Revisa los requisitos del proyecto. Los proyectos estaticos no requieren dependencias. Los proyectos Python incluyen `requirements.txt` cuando usan librerias externas.

## Ejecucion
```bash
Abrir index.html o ejecutar npm test para validar conversiones.
```

## Estructura
```txt
.
|-- README.md
|-- docs/
|   |-- project-notes.md
|   `-- technical-overview.md
`-- codigo del proyecto
```

## Variables de entorno
No usa secrets. Frankfurter es publico sin key.

Este proyecto es una demo de portafolio. Las variables sensibles no se suben al repositorio. Cuando una API requiere clave, se incluye un archivo `.env.example` para mostrar la configuracion esperada sin exponer secrets reales.

## Screenshots
Agrega capturas en `docs/screenshots/` cuando publiques el repo. Sugerencia: una captura desktop y una mobile mostrando el flujo principal.

## Decisiones tecnicas
- Se priorizo una implementacion pequena, clara y ejecutable localmente.
- La logica sensible se separo de la interfaz cuando aporta legibilidad.
- Los errores se muestran con microcopy sobrio para mantener personalidad sin perder profesionalismo.

## Posibles mejoras
- Agregar pipeline CI para tests.
- Guardar screenshots reales del proyecto desplegado.
- Mejorar accesibilidad con auditorias Lighthouse/axe.

## Estado
Funcional como demo de portafolio.
