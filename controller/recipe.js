const Recipe = require('../models/recipe');
const getRecipes = async(req,res) =>{
    const recipes = await Recipe.find()
    return res.json(recipes);
}
    

const getRecipe = (req, res) => {
   
}
const addRecipe = (req, res) => {
    res.json({ message: "adding a recipe" });
}
const editRecipe = (req, res) => {
    res.json({ message: "editing a recipe" });
}
const deleteRecipe = (req, res) => {
    res.json({ message: "deleting a recipe" });
}

module.exports = {
    getRecipes,getRecipe,addRecipe,editRecipe,deleteRecipe
}