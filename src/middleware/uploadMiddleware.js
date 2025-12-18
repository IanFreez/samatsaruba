import multer from 'multer';

const upload = multer({ dest: 'uploads/' });

export const uploadCsv = upload.single('file');