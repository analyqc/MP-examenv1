/**
 * Repository Pattern: capa de acceso a datos de prueba.
 * Lee el archivo Excel desde la raíz del proyecto (Datos-pruebas.xlsx).
 * Una sola fuente de verdad para datos de tests.
 */
import * as XLSX from 'xlsx';
import * as fs from 'fs';
import { EXCEL_DATA_PATH } from '../config';

export interface PokemonTestData {
  id: number;
  name: string;
}

export class TestDataRepository {
  private static instance: TestDataRepository;

  private constructor() {}

  static getInstance(): TestDataRepository {
    if (!TestDataRepository.instance) {
      TestDataRepository.instance = new TestDataRepository();
    }
    return TestDataRepository.instance;
  }

  /**
   * Lee el Excel desde la raíz del proyecto.
   * Fila 1 = cabecera (ignorada). Cada fila subsiguiente = un registro de prueba.
   */
  getPokemonTestData(filePath?: string): PokemonTestData[] {
    const excelPath = filePath || EXCEL_DATA_PATH;

    if (!fs.existsSync(excelPath)) {
      throw new Error(
        `No se encontró Datos-pruebas.xlsx en la raíz del proyecto (${excelPath}). ` +
          `Ejecute 'npm install' o 'node scripts/create-excel.js'`
      );
    }

    const workbook = XLSX.readFile(excelPath);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const rawData = XLSX.utils.sheet_to_json<(number | string)[]>(worksheet, {
      header: 1,
      defval: '',
    });

    const rows = rawData.slice(1) as (number | string)[][];
    const result: PokemonTestData[] = [];

    for (const row of rows) {
      const id = typeof row[0] === 'number' ? row[0] : parseInt(String(row[0]), 10);
      const name = String(row[1] || '').trim();
      if (name && !isNaN(id)) {
        result.push({ id, name });
      }
    }

    return result;
  }
}
