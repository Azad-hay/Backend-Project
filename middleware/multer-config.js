const multer = require('multer')
const path = require('path');


const ALLOWED_MIME_TYPES = ['image/png', 'image/jpeg', 'image/avif', 'image/webp'];
const ALLOWED_EXTENSIONS = ['.png', '.jpg', '.jpeg', '.avif', '.webp'];

const fileFilter = (req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();

  const mimeOk = ALLOWED_MIME_TYPES.includes(file.mimetype);
  const extOk = ALLOWED_EXTENSIONS.includes(ext);

  if (mimeOk && extOk) {
    cb(null, true);
  } else {
    cb(new Error('Seuls les fichiers PNG, WEBP, JPG/JPEG et AVIF sont autorisés.'), false);
  }
};

const upload = multer({
  storage: multer.memoryStorage(),
  fileFilter
  });

module.exports = upload.single('image');
