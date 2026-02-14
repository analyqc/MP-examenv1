/**
 * Función de conveniencia que delega al TestDataRepository.
 * Mantiene compatibilidad. Para mayor reutilización, use TestDataRepository directamente.
 */
import { TestDataRepository } from '../repositories/TestDataRepository';

export type { PokemonTestData } from '../repositories/TestDataRepository';

export function readTestData(filePath?: string) {
  return TestDataRepository.getInstance().getPokemonTestData(filePath);
}
