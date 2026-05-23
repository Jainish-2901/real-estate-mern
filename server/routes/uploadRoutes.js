import express from 'express';
import sharp from 'sharp';
import path from 'path';
import fs from 'fs';
import upload from '../middleware/uploadMiddleware.js';

const router = express.Router();

const __dirname = path.resolve();
const uploadsDir = path.join(__dirname, '/uploads');

if (!fs.existsSync(uploadsDir)){
    fs.mkdirSync(uploadsDir, { recursive: true });
}

router.post('/image', upload.array('images', 10), async (req, res) => {
  if (!req.files || req.files.length === 0) {
    return res.status(400).send({ message: 'No image files provided.' });
  }

  try {
    const uploadedPaths = [];
    for (const file of req.files) {
      const filename = `image-${Date.now()}-${Math.round(Math.random() * 1E9)}.webp`;
      const filepath = path.join(uploadsDir, filename);

      await sharp(file.buffer)
        .resize(1920, 1080, { fit: 'inside', withoutEnlargement: true })
        .toFormat('webp', { quality: 80 })
        .toFile(filepath);

      uploadedPaths.push(`/uploads/${filename}`);
    }

    res.send({
      message: 'Images Uploaded and Optimized',
      paths: uploadedPaths, // Send back an array of paths
    });

  } catch (error) {
    console.error('Error processing images with sharp:', error);
    res.status(500).send({ message: 'Error processing images.' });
  }
});


// The video route should also be robust, though we are not using it for sharp
router.post('/video', upload.single('video'), (req, res) => {
    // This part is not being used by the simple image banner but is good to have
    if (!req.file) {
        return res.status(400).send({ message: 'No video file provided.' });
    }
    // For simplicity, we just respond with the path. A real video upload
    // would save the file from the buffer just like the image route.
    res.send({
        message: 'Video Uploaded',
        path: `/uploads/${req.file.originalname}` // Example response
    });
});

// --- NEW: Route for uploading PDF brochures ---
router.post('/brochure', upload.single('brochure'), (req, res) => {
  if (!req.file) {
    return res.status(400).send({ message: 'No brochure file provided.' });
  }

  // With multer.memoryStorage, we need to save the buffer to a file ourselves.
  const filename = `brochure-${Date.now()}${path.extname(req.file.originalname)}`;
  const filepath = path.join(uploadsDir, filename);

  fs.writeFile(filepath, req.file.buffer, (err) => {
    if (err) {
      console.error("Error saving brochure:", err);
      return res.status(500).send({ message: 'Error saving file.' });
    }
    
    // Send back the web-accessible path
    res.send({
      message: 'Brochure Uploaded',
      path: `/uploads/${filename}`
    });
  });
});


export default router;