const mongoose = require('mongoose')
const uniqueValidator = require('mongoose-unique-validator').default

const userSchema = mongoose.Schema({
    email: {
        type: String, 
        required: [true, "L'adresse e-mail est obligatoire."], 
        unique: true,
        lowercase: true,
        trim: true,
        match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, "Veuillez fournir une adresse e-mail valide."]
    },
    password: {
        type: String, 
        required: [true, "Le mot de passe est obligatoire."]
    }
})

userSchema.plugin(uniqueValidator)

module.exports = mongoose.model('User', userSchema)