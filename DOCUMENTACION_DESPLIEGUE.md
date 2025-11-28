# Documentación de Despliegue Automatizado

## Introducción
Este documento describe el proceso de automatización implementado para el despliegue de la página web "Página de Terror" utilizando GitHub Actions y GitHub Pages.

## 1. Automatización de Pruebas
Para asegurar la calidad del código antes del despliegue, se han configurado pruebas automatizadas.

### Herramientas Utilizadas
- **Jest**: Framework de pruebas de JavaScript.
- **JSDOM**: Entorno para simular el DOM del navegador en las pruebas.

### Archivos de Configuración
- **`package.json`**: Define las dependencias (`jest`, `jest-environment-jsdom`) y el script de prueba (`npm test`).
- **`tests/validacion.test.js`**: Contiene las pruebas que validan:
    - La existencia del título correcto.
    - La presencia de elementos clave (encabezado, botones).
    - La correcta vinculación de la hoja de estilos.

### Evidencia de Ejecución
Al ejecutar `npm test`, Jest busca archivos `.test.js`, carga el entorno JSDOM con el contenido de `index.html` y verifica que se cumplan las condiciones esperadas.

## 2. Despliegue Automatizado (GitHub Actions)
Se ha configurado un flujo de trabajo (workflow) de CI/CD para desplegar automáticamente la página cada vez que se hace un cambio en la rama principal.

### Archivo de Workflow
- **`.github/workflows/deploy.yml`**: Define los pasos del proceso.

### Pasos del Workflow
1.  **Build & Test**:
    - Descarga el código (`checkout`).
    - Instala Node.js.
    - Instala las dependencias (`npm install`).
    - Ejecuta las pruebas (`npm test`). Si las pruebas fallan, el despliegue se detiene.
2.  **Deploy**:
    - Si las pruebas pasan, sube los archivos como un "artefacto".
    - Despliega el artefacto en GitHub Pages.

## 3. Documentos Necesarios
Para replicar esta automatización, se requieren los siguientes archivos en el repositorio:

1.  **`package.json`**: Para gestionar dependencias y scripts.
2.  **`tests/`**: Carpeta con los archivos de prueba.
3.  **`.github/workflows/deploy.yml`**: Configuración de GitHub Actions.
4.  **`index.html`, `css/`, `js/`**: El código fuente de la página.

## Enlace al Proyecto
[Inserta aquí el link a tu repositorio o página desplegada]
