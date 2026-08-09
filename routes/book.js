const express = require('express')
const router = express.Router()
const auth = require('../middleware/auth')
const multer = require('../middleware/multer-config')
const sharpConfig = require('../middleware/sharp-config')
const bookCheck = require('../middleware/validate-book')

const bookCtrl = require('../controllers/book')

router.get('/bestrating', bookCtrl.getBestRating)
router.get('/:id', bookCtrl.getOneBook)
router.get('/', bookCtrl.getAllBooks)
router.post('/:id/rating', auth , bookCtrl.rateBook )
router.post('/', auth, multer, bookCheck, sharpConfig, bookCtrl.createBook)
router.put('/:id', auth, multer, bookCheck, sharpConfig, bookCtrl.modifyBook)
router.delete('/:id', auth, bookCtrl.deleteBook)

module.exports = router