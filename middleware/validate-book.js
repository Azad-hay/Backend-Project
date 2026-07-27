const validateBook = (req, res, next) => {
    try {
        const bookData = req.body.book ? JSON.parse(req.body.book) : req.body
        const errors = []

        // Titre
        if (!bookData.title || typeof bookData.title !== 'string' || bookData.title.trim().length === 0) {
            errors.push('Le titre est requis et doit être une chaîne non vide')
        } else if (bookData.title.length > 150) {
            errors.push('Le titre ne doit pas dépasser 150 caractères')
        }

        // Auteur
        if (!bookData.author || typeof bookData.author !== 'string' || bookData.author.trim().length === 0) {
            errors.push("L'auteur est requis et doit être une chaîne non vide")
        } else if (bookData.author.length > 100) {
            errors.push("Le nom de l'auteur ne doit pas dépasser 100 caractères")
        }

        // Année
        const currentYear = new Date().getFullYear()
        const year = Number(bookData.year)
        if (bookData.year === undefined || bookData.year === null || bookData.year === '') {
            errors.push("L'année est requise")
        } else if (!Number.isInteger(year) || year < 1450 || year > currentYear) {
            errors.push(`L'année doit être un entier compris entre 1450 et ${currentYear}`)
        }

        // Genre
        if (!bookData.genre || typeof bookData.genre !== 'string' || bookData.genre.trim().length === 0) {
            errors.push('Le genre est requis et doit être une chaîne non vide')
        }

        if (errors.length > 0) {
            return res.status(400).json({ error: errors })
        }


        req.bookData = {
            title: bookData.title.trim(),
            author: bookData.author.trim(),
            year,
            genre: bookData.genre.trim()
        }

        next()
    } catch (error) {
        res.status(400).json({ error: 'Corps de requête invalide (JSON malformé)' })
    }
}

module.exports = validateBook