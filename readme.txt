========================================================
  DEMOBLAZE - PRUEBAS E2E Y API CON CYPRESS
  readme.txt — Instrucciones de Ejecución
========================================================

DESCRIPCIÓN DEL PROYECTO
─────────────────────────
Este proyecto implementa pruebas automatizadas E2E y de API
para el sitio https://www.demoblaze.com utilizando Cypress.

  • E2E  → Flujo completo de compra (agregar productos, carrito, pago)
  • API  → Registro e inicio de sesión vía REST API

ESTRUCTURA DEL PROYECTO
─────────────────────────
demoblaze-tests/
├── cypress/
│   ├── e2e/
│   │   ├── e2e_compra.cy.js       ← Prueba E2E flujo de compra
│   │   └── api_demoblaze.cy.js    ← Pruebas de API signup/login
│   ├── support/
│   │   ├── commands.js            ← Comandos personalizados Cypress
│   │   └── e2e.js                 ← Punto de entrada del soporte
│   ├── screenshots/               ← Capturas automáticas en fallo
│   └── reports/                   ← Reportes HTML generados
├── cypress.config.js              ← Configuración de Cypress
├── package.json                   ← Dependencias del proyecto
├── readme.txt                     ← Este archivo
└── conclusiones.txt               ← Hallazgos del ejercicio

PRE-REQUISITOS
─────────────────────────
1. Node.js versión 16 o superior instalado
   → Verificar: node --version
   → Descargar: https://nodejs.org/

2. npm versión 7 o superior (incluido con Node.js)
   → Verificar: npm --version

3. Conexión a internet activa
   (los tests acceden a https://www.demoblaze.com)

4. Google Chrome instalado (recomendado)

INSTALACIÓN — PASO A PASO
─────────────────────────
Paso 1: Descomprimir el archivo .zip/.rar en una carpeta local
         Ejemplo: C:\pruebas\demoblaze-tests\  (Windows)
                  ~/pruebas/demoblaze-tests/   (Mac/Linux)

Paso 2: Abrir una terminal/consola en esa carpeta
         Windows: clic derecho → "Abrir en Terminal"
         Mac/Linux: cd ~/pruebas/demoblaze-tests

Paso 3: Instalar las dependencias
         > npm install

         (Este paso descarga Cypress y los reportes. Puede demorar
          3-5 minutos la primera vez según la velocidad de internet.)

Paso 4: Verificar que Cypress está instalado correctamente
         > npx cypress verify

EJECUCIÓN DE LAS PRUEBAS
─────────────────────────

── MODO INTERACTIVO (recomendado para ver la ejecución en vivo) ──

  > npm run cy:open

  Se abre la interfaz de Cypress. Luego:
  1. Seleccionar "E2E Testing"
  2. Seleccionar el navegador (Chrome recomendado)
  3. Clic en "Start E2E Testing"
  4. Elegir el archivo de prueba:
     • e2e_compra.cy.js   → Prueba E2E flujo de compra
     • api_demoblaze.cy.js → Pruebas de API

── MODO HEADLESS (ejecución en consola sin navegador visible) ──

  Ejecutar SOLO las pruebas E2E:
  > npm run cy:run:e2e

  Ejecutar SOLO las pruebas de API:
  > npm run cy:run:api

  Ejecutar TODAS las pruebas:
  > npm run cy:run:all

  Los reportes HTML se generarán automáticamente en:
  → cypress/reports/

── EJECUCIÓN EN NAVEGADOR ESPECÍFICO ──

  > npx cypress run --browser chrome
  > npx cypress run --browser firefox
  > npx cypress run --browser edge

VER REPORTES
─────────────────────────
Después de ejecutar las pruebas, abrir el reporte HTML en:
  cypress/reports/mochawesome.html

(Abrir directamente en el navegador con doble clic)

CASOS DE PRUEBA INCLUIDOS
─────────────────────────

E2E — e2e_compra.cy.js:
  TC01 → Flujo completo de compra:
          - Agrega "Samsung galaxy s6" al carrito
          - Agrega "Nokia lumia 1520" al carrito
          - Visualiza el carrito y verifica los 2 productos
          - Completa el formulario con datos de compra
          - Verifica la confirmación "Thank you for your purchase!"
  TC02 → Verificación de persistencia del carrito

API — api_demoblaze.cy.js:
  TC01 → Registro exitoso de usuario nuevo
  TC02 → Registro fallido con usuario ya existente
  TC03 → Login exitoso con credenciales correctas
  TC04 → Login fallido con contraseña incorrecta
  TC05 → Login fallido con usuario inexistente

RESOLUCIÓN DE PROBLEMAS COMUNES
─────────────────────────────────
• Error "Cannot find module 'cypress'":
  → Ejecutar: npm install

• Error de timeout en los tests:
  → Verificar conexión a internet
  → El sitio demoblaze.com puede tener latencia variable

• Error "Chrome not found":
  → Instalar Chrome o ejecutar con: npx cypress run --browser electron

• Tests fallan por productos no disponibles:
  → El catálogo de demoblaze puede variar; revisar que los
    productos listados en el test existen en la página principal

INFORMACIÓN ADICIONAL
─────────────────────────
Framework:    Cypress 13.x
Lenguaje:     JavaScript (ES6+)
Reporte:      Mochawesome (HTML + JSON)
Sitio E2E:    https://www.demoblaze.com
API Base URL: https://api.demoblaze.com

========================================================
