/**
 * Utilidad para encriptar la clave secreta con SHA256.
 * La clave nunca se expone en logs - solo se loguea el hash.
 */
import * as crypto from 'crypto';

/**
 * Encripta un valor con SHA256 y retorna el hash en hexadecimal.
 */
export function encryptWithSHA256(value: string): string {
  return crypto.createHash('sha256').update(value, 'utf8').digest('hex');
}

/**
 * Obtiene la clave secreta según el ambiente (QA o CERT).
 * Las claves se configuran mediante variables de entorno para no exponerlas en código.
 */
export function getSecretKey(): string {
  const env = process.env.TEST_ENV || 'QA';
  const key = env === 'CERT' ? process.env.SECRET_KEY_CERT : process.env.SECRET_KEY_QA;
  if (!key) {
    throw new Error(
      `Debe configurar SECRET_KEY_QA o SECRET_KEY_CERT según el ambiente. ` +
        `Ejemplo: SECRET_KEY_QA=xxx npm test`
    );
  }
  return key;
}
