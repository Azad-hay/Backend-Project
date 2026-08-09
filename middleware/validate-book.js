const fs = require('fs');


const validateBook = (req, res, next) => {
    try {
        const bookData = req.body.book ? JSON.parse(req.body.book) : req.body;
        const errors = [];

        // Titre
        if (!bookData.title || typeof bookData.title !== 'string' || bookData.title.trim().length === 0) {
            errors.push('Le titre est requis et doit être une chaîne non vide');
        }

        // Auteur
        if (!bookData.author || typeof bookData.author !== 'string' || bookData.author.trim().length === 0) {
            errors.push("L'auteur est requis et doit être une chaîne non vide");
        }

        // Année
        const currentYear = new Date().getFullYear();
        const year = Number(bookData.year);

        if (bookData.year === undefined || bookData.year === null || bookData.year === '') {
            errors.push("L'année est requise");
        } else if (!Number.isInteger(year) || year < 1000 || year > currentYear) {
            errors.push(`L'année doit être un entier compris entre 1000 et ${currentYear}`);
        }

        // Genre
        if (!bookData.genre || typeof bookData.genre !== 'string' || bookData.genre.trim().length === 0) {
            errors.push('Le genre est requis et doit être une chaîne non vide');
        }

        if (errors.length > 0) {
            if (req.file?.filename) {
                fs.unlink(`image/${req.file.filename}`, () => {});
            }

            return res.status(400).json({ error: errors });
        }

        req.body.bookData = {
            title: bookData.title.trim(),
            author: bookData.author.trim(),
            year,
            genre: bookData.genre.trim()
        };

        next();

    } catch (error) {
        if (req.file?.filename) {
            fs.unlink(`image/${req.file.filename}`, () => {});
        }

        return res.status(400).json({ error: 'Corps de requête invalide (JSON malformé)' });
    }
};

module.exports = validateBook;