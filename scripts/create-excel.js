/**
 * Script para crear el archivo Datos-pruebas.xlsx con datos de prueba.
 * Se ejecuta automáticamente después de npm install.
 */
const XLSX = require('xlsx');
const path = require('path');
const fs = require('fs');

const projectRoot = path.join(__dirname, '..');
const outputPath = path.join(projectRoot, 'Datos-pruebas.xlsx');

const data = [
  ['id', 'name'],
  [1, 'Bulbasaur'],
  [25, 'Pikachu'],
  [4, 'Charmander'],
  [7, 'Squirtle'],
  [133, 'Eevee'],
];

const workbook = XLSX.utils.book_new();
const worksheet = XLSX.utils.aoa_to_sheet(data);
XLSX.utils.book_append_sheet(workbook, worksheet, 'Pokemon');

if (!fs.existsSync(projectRoot)) {
  fs.mkdirSync(projectRoot, { recursive: true });
}

XLSX.writeFile(workbook, outputPath);
console.log('Archivo Datos-pruebas.xlsx creado correctamente en:', outputPath);
