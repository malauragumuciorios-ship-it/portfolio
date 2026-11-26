# Español e inglés

El sitio conserva sus direcciones en español y añade las equivalentes con el prefijo /en. El selector ES / EN mantiene la página o proyecto actual. Las dos versiones se generan como páginas estáticas y tienen el atributo HTML lang correspondiente. No utilizan servicios externos de traducción, cuentas ni suscripciones.

- Páginas en español: src/app/(es).
- Páginas en inglés: src/app/(english)/en.
- Textos y recursos originales de proyectos: src/data/projects.ts, crefet.ts y hospital.ts.
- Traducciones de proyectos, secciones, pies de imagen y descripciones alternativas: src/data/projects.en.ts. Conservan los mismos archivos y proporciones.
- Cabecera, pie, retícula, marcadores y lightbox: componentes compartidos con contenido localizado.
- Dirección visual y responsive: src/app/globals.css, compartido por ambos idiomas.
- La vista previa estática usa tools/translations.en.json para sus textos de interfaz. Regenerar con node tools/preview.mjs --export y node tools/preview.mjs --export --english.

Al añadir un proyecto, mantener el mismo slug en ambos idiomas y completar la traducción inglesa de todos sus campos y pies de imagen. No se traduce ni se altera el contenido gráfico de las láminas, las marcas, los nombres propios o los PDF originales: se identifican como documentos originales en español. El CV definitivo continúa pendiente.

Las páginas inglesas se redactan y revisan junto con las españolas; al cambiar un texto de página, actualizar ambas rutas. No cambiar el diseño duplicando hojas de estilo.

Validación: compilación Next.js y TypeScript correctos; rutas y recursos de ambas versiones comprobados. No se realizó control visual en navegador en esta sesión. Revisar la vista privada antes de publicar en Vercel.
