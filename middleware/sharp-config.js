const sharp = require('sharp')
const path = require('path')

module.exports = (req, res, next) => {
    if (!req.file) return next()

    const name = req.file.originalname.split(' ').join('_').split('.')[0]
    const filename = `${name}${Date.now()}.webp`

    sharp(req.file.buffer)
        
        .webp({ quality: 80 })
        .toFile(path.join(__dirname, '..', 'image', filename))
        .then(() => {
            req.file.filename = filename
            next()
        })
        .catch(error => res.status(500).json({ error }))
}