# Script de configuración inicial para el challenge
# Ejecutar: .\setup.ps1

Write-Host "=== Configuracion del Challenge de Automatizacion ===" -ForegroundColor Cyan

# Verificar Node.js
try {
    $nodeVersion = node --version 2>$null
    if ($nodeVersion) {
        Write-Host "[OK] Node.js instalado: $nodeVersion" -ForegroundColor Green
    } else {
        throw "Node no encontrado"
    }
} catch {
    Write-Host "[ERROR] Node.js no esta instalado o no esta en el PATH." -ForegroundColor Red
    Write-Host "Descargue Node.js desde: https://nodejs.org/" -ForegroundColor Yellow
    exit 1
}

# Instalar dependencias
Write-Host "`nInstalando dependencias..." -ForegroundColor Cyan
npm install

# Crear .env si no existe
if (-not (Test-Path .env)) {
    Copy-Item .env.example .env
    Write-Host "[OK] Archivo .env creado desde .env.example" -ForegroundColor Green
} else {
    Write-Host "[OK] Archivo .env ya existe" -ForegroundColor Green
}

Write-Host "`n=== Configuracion completada ===" -ForegroundColor Cyan
Write-Host "Ejecute 'npm test' para correr las pruebas." -ForegroundColor Yellow
Write-Host "Ejecute 'npm run report' para ver el reporte HTML." -ForegroundColor Yellow
