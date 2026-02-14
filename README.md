# Challenge de Automatización

Proyecto de automatización con **Playwright + TypeScript** que incluye pruebas API y pruebas web.

## Requisitos previos

1. **Node.js** (versión 18 o superior)
   - Descargar e instalar desde: https://nodejs.org/

2. **Verificar instalación**
   ```bash
   node --version
   npm --version
   ```

## Instalación

1. Clonar el repositorio (o descargar el proyecto)

2. Instalar dependencias:
   ```bash
   npm install
   ```

3. Configurar variables de entorno para las claves secretas:
   - Copiar el archivo `.env.example` a `.env`:
     ```bash
     copy .env.example .env
     ```
   - O en Windows PowerShell:
     ```powershell
     Copy-Item .env.example .env
     ```
   - Editar `.env` y configurar las claves según el ambiente (QA o CERT)

4. El archivo `Datos-pruebas.xlsx` se crea automáticamente al ejecutar `npm install`. Contiene los datos de prueba para los Pokémon.

## Ejecución de las pruebas

### Ejecutar todas las pruebas
```bash
npm test
```

### Ejecutar solo pruebas API
```bash
npm run test:api
```

### Ejecutar solo pruebas Web
```bash
npm run test:web
```

### Ejecutar segun el ambiente

**PowerShell** (Windows):
```powershell
$env:TEST_ENV="QA"; npm run test
```
o para CERT:
```powershell
$env:TEST_ENV="CERT"; npm run test
```

**Nota:** El orden importa: primero se asigna la variable, luego `npm run test`. No usar `npm run test $env:TEST_ENV=QA` (eso pasa argumentos incorrectos a Playwright).

### Ejecutar con navegador visible
```bash
npm run test:headed
```

## Generar y ver el reporte

Después de ejecutar las pruebas, se genera un reporte HTML. Para visualizarlo:

```bash
npm run report 
start playwright-report\index.html
```

Esto abrirá el reporte en el navegador con los resultados, capturas de pantalla en fallos, trazas y videos.

## Estructura del proyecto

El archivo **Datos-pruebas.xlsx** se encuentra en la **raíz del proyecto**.

```
examen/
├── Datos-pruebas.xlsx      # Datos de prueba en la raíz (creado por postinstall)
├── src/
│   ├── config/             # Rutas, constantes (Excel en raíz, URLs)
│   ├── fixtures/           # Fixtures de Playwright (clave encriptada)
│   ├── pages/              # POM: BasePage, WikipediaPokemonPage
│   ├── clients/            # API Clients: PokeAPI, JSONPlaceholder
│   ├── repositories/       # TestDataRepository (lectura Excel)
│   ├── services/           # ImageService (descarga, validación)
│   └── utils/              # Utilidades (encriptación)
├── tests/
│   ├── api/                # Pruebas API (usan clients)
│   └── web/                # Pruebas Web (usan POM, services)
├── playwright.config.ts
├── package.json
└── README.md
```

### Patrones aplicados

- **Page Object Model (POM)**: BasePage, WikipediaPokemonPage
- **API Clients**: Encapsulación de endpoints reutilizable
- **Repository**: TestDataRepository para datos de prueba
- **Service Layer**: ImageService para lógica de imágenes
- **Config centralizada**: Rutas y constantes en un solo lugar

## Descripción de las pruebas

### API - Parte 1 (PokeAPI)
- Lee `Datos-pruebas.xlsx`
- Ejecuta GET a `https://pokeapi.co/api/v2/pokemon/{id}` y `/{name}`
- Valida: id, name, abilities, tiempo de respuesta < 10 segundos
- Loguea fecha/hora de finalización

### API - Parte 2 (JSONPlaceholder)
- POST a `https://jsonplaceholder.typicode.com/posts`
- Valida status 201 y estructura de respuesta

### Prueba Web (Wikipedia)
- Lee `Datos-pruebas.xlsx` (nombres de Pokémon)
- Navega a `https://en.wikipedia.org/wiki/{pokemonName}`
- Valida el título de la página
- Loguea quién realizó el dibujo (artista)
- Descarga la imagen interactuando con elementos web (sin hardcodear URL)
- Guarda en carpeta `images/` (se crea si no existe)
- Valida extensión (.jpg, .jpeg, .png, .svg) y tamaño < 500KB

## Logs y evidencia

- **Clave encriptada**: Se loguea el SHA256 de la clave antes de cada test (mediante fixture)
- **Fecha/hora de finalización**: Se loguea al terminar cada test
- **Screenshots**: Se capturan en fallos
- **Video**: Se graba en fallos
- **Reporte HTML**: Contiene trazas y evidencia completa

## Ambiente

- `TEST_ENV=QA` o `TEST_ENV=CERT` para seleccionar la clave secreta
- Las claves se configuran en `.env` (archivo no versionado)
