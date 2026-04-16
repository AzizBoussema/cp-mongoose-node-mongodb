const express = require('express');
require('dotenv').config();


const app = express();
// import de la fonction
const connectDB = require('./config/connectDB');
const { createPerson, insertPlusieurs } = require('./crud');
// l'appel
connectDB();

// appel des CRUD
let person = {
    name: "Aziz",
    email: "contact@gmail.com",
    age: 40,
    favoriteFoods: ['Pizza', 'Pasta']
};

// createPerson(person);
// un tableau
let tabpersonnes = [
    {
        name: "Sami",
        email: "sami@gmail.com",
        age: 30,
        favoriteFoods: ['Couscous', 'Tajine']
    },
    {
        name: "Yasmine",
        email: "yasmine@gmail.com",
        age: 25,
        favoriteFoods: ['Salade', 'Sandwich']
    },
    {
        name: "Amine",
        email: "amine@gmail.com",
        age: 35,
        favoriteFoods: ['Burger', 'Fries']
    },
    {
        name: "Nadia",
        email: "nadia@gmail.com",
        age: 28,
        favoriteFoods: ['Sushi', 'Ramen']
    }
]
// insertPlusieurs(tabpersonnes);
// le serveur
const PORT = process.env.PORT || 3500;
app.listen(PORT, (err) => {
    err
    ? console.log(err)
    : console.log(`Le serveur est en cours d'exécution sur le port :http://localhost:${PORT}`);
});