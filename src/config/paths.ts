/**
 * Configuración centralizada de rutas del proyecto.
 * El Excel Datos-pruebas.xlsx se encuentra en la raíz del proyecto.
 */
import * as path from 'path';

/** Raíz del proyecto (donde está package.json) */
export const PROJECT_ROOT = path.resolve(process.cwd());

/** Ruta al archivo Excel en la raíz del proyecto */
export const EXCEL_DATA_PATH = path.join(PROJECT_ROOT, 'Datos-pruebas.xlsx');

/** Carpeta para imágenes descargadas */
export const IMAGES_FOLDER = path.join(PROJECT_ROOT, 'images');
