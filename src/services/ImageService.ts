/**
 * Service: lógica de descarga, guardado y validación de imágenes.
 * Responsabilidad única - reutilizable en diferentes contextos.
 */
import * as fs from 'fs';
import * as path from 'path';
import { IMAGES_FOLDER } from '../config';
import { VALIDATION } from '../config';

export class ImageService {
  ensureImagesFolder(): void {
    if (!fs.existsSync(IMAGES_FOLDER)) {
      fs.mkdirSync(IMAGES_FOLDER, { recursive: true });
    }
  }

  getExtensionFromUrl(url: string): string {
    try {
      const pathname = new URL(url).pathname;
      const ext = path.extname(pathname).toLowerCase();
      return ext || '.jpg';
    } catch {
      return '.jpg';
    }
  }

  isValidExtension(ext: string): boolean {
    const normalized = ext.toLowerCase();
    return (VALIDATION.VALID_IMAGE_EXTENSIONS as readonly string[]).includes(normalized);
  }

  getSavePath(filename: string, extension: string): string {
    this.ensureImagesFolder();
    const safeName = filename.replace(/[^a-zA-Z0-9-_]/g, '_');
    return path.join(IMAGES_FOLDER, `${safeName}${extension}`);
  }

  saveImage(buffer: Buffer, savePath: string): void {
    this.ensureImagesFolder();
    fs.writeFileSync(savePath, buffer);
  }

  getFileSizeBytes(filePath: string): number {
    return fs.statSync(filePath).size;
  }

  validateImage(filePath: string, extension: string): { valid: boolean; error?: string } {
    if (!this.isValidExtension(extension)) {
      return { valid: false, error: `Extensión ${extension} inválida. Válidas: ${VALIDATION.VALID_IMAGE_EXTENSIONS.join(', ')}` };
    }
    const size = this.getFileSizeBytes(filePath);
    if (size >= VALIDATION.MAX_IMAGE_SIZE_BYTES) {
      return { valid: false, error: `Tamaño ${size} bytes excede el máximo de ${VALIDATION.MAX_IMAGE_SIZE_BYTES}` };
    }
    return { valid: true };
  }
}
