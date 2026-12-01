import multer from 'multer';
declare const uploadPQRS: multer.Multer;
declare const upload: multer.Multer;
declare const uploadWithErrorHandling: (req: any, res: any, next: any) => void;
export default upload;
export { uploadWithErrorHandling, uploadPQRS };
