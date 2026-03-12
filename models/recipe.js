const mongoose = require('mongoose');
const { start } = require('node:repl');
const recipeSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    ingredients:{
        type:String,
        required:true
    },
    instruction:{
        type:String,
    },
    time:{
        type:String,
    },
    coverImage: {
        type:String,
    },
})
module.exports = mongoose.model('Recipe', recipeSchema);

