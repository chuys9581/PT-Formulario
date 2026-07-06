/**
 * Domain-level media file abstraction.
 * Decouples the application layer from Express/Multer specifics.
 */
export interface IMediaFile {
  filename: string;
  originalname: string;
  mimetype: string;
  path: string;
  size: number;
}
