import multer from 'multer';
import path from 'path';

// --- THIS IS THE CRUCIAL PART ---
// We MUST use memoryStorage to get the file buffer for sharp to process.
const storage = multer.memoryStorage();

function checkFileType(file, cb) {
  // Check for image file types
  const filetypes = /jpeg|jpg|png|gif|webp|mp4|mov|avi|mkv|pdf/;
  const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = filetypes.test(file.mimetype);

  if (extname && mimetype) {
    return cb(null, true);
  } else {
    cb(new Error('Error: Images Only!'));
  }
}

const upload = multer({
  storage: multer.memoryStorage(),
  fileFilter: function(req, file, cb) {
    checkFileType(file, cb);
  },
  limits: { fileSize: 25 * 1024 * 1024 } // 25MB limit for PDFs
});

export default upload;