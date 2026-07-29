const Book = require('../models/Book')
const fs = require('fs')
const user = require('../models/user')

exports.getOneBook = (req, res, next) => {
    Book.findOne({_id: req.params.id})
    .then( book => res.status(200).json(book))
    .catch(error => res.status(400).json ({error}))
}

exports.getAllBooks = (req, res, next) => {
    Book.find()
    .then (Books => res.status(200).json(Books))
    .catch (error   =>res.status(400).json({error}))
}

exports.createBook = (req, res, next) => {
 console.log(req.body.book)   
try {
    const rawBookObject = JSON.parse(req.body.book)
    const bookObject = req.body.bookData
    const book = new Book ({
        title: bookObject.title,
        author: bookObject.author,
        year: bookObject.year,
        genre: bookObject.genre,
        userId : req.auth.userId,
        imageUrl : `${req.protocol}://${req.get('host')}/books/${req.file.filename}`,
        ratings : [
            {
                userId : req.auth.userId,
                grade : rawBookObject.ratings[0].grade
            }
        ],
        averageRating : rawBookObject.ratings[0].grade
    })
    console.log(book)
    book.save()
        .then ( () => res.status(201).json ({ message : 'Livre créé'}))
        .catch(error => {
            console.log('hello')
            res.status(400).json({error})
        
        });
} catch (error) {
        res.status(400).json({ error })
}}

exports.rateBook = (req, res , next) => {
    const userId = req.auth.userId
    const grade = req.body.rating
    Book.findOne({ _id : req.params.id})
    .then(book => {

        const existingRatingIndex = book.ratings.findIndex ( r => r.userId === userId)
        
        if ( existingRatingIndex !== -1) {
            res.status(400).json({error})
        } else {
            book.ratings.push ({userId, grade})
        }
        
        const totalRating = book.ratings.reduce ((sum, r) => sum + r.grade, 0);
        book.averageRating = totalRating/book.ratings.length
        
        book.save()
        .then(uptadedBookRated => res.status(200).json(uptadedBookRated))
        .catch(error => res.status(400).json({error}))
        
    })  
    .catch(error => res.status(400).json({error}))
}

exports.getBestRating = (req, res, next) => {
    Book.find()
        .sort({averageRating : -1})
        .limit(3)
        .then(books => res.status(200).json(books))            
        .catch(error => res.status(400).json({error}))
}

exports.deleteBook = (req, res, next) => {
    Book.findOne({_id: req.params.id})
    .then(book => {
        if (book.userId != req.auth.userId) {
            res.status(403).json({message : 'Non-autorisé'})
        } else {
            const filename = book.imageUrl.split('/books/')[1]
            fs.unlink(`image/${filename}`, () => 
            book.deleteOne ({_id : req.params.id})
            .then(() => res.status(200).json ({message : 'Livre Supprimé'}))
            .catch( error => res.status(401).json({error}))
        )}
    })
    .catch( error => res.status(500).json ({error}))
}

exports.modifyBook = (req, res , next) => {
    try {
        const bookObject = req.file ? {
            ...req.body.bookData,
            imageUrl : `${req.protocol}://${req.get('host')}/books/${req.file.filename}`
        } : {
            ...req.body.bookData
        }
        Book.findOne({_id: req.params.id})
        .then((book) => {
            if (book.userId != req.auth.userId) {
                res.status(403).json ({message : 'Non-autorisé'})
            } else {
                if (req.file) {
                    const filename = book.imageUrl.split('/books/')[1]
                    fs.unlink(`image/${filename}`, 
                    (err) => {if (err) console.log('Erreur suppression ancienne image:', err )    
                })
                }
                Book.updateOne({_id:req.params.id}, {...bookObject, _id : req.params.id})
                .then(() => res.status(200).json({message: 'Livre modifié'}))
                .catch(error => res.status(403).json({error}))
            }
        })
        .catch(error => res.status(400).json({error}))
    } catch (error) { res.status(400).json({error}) }
}
