
const Person = require("./models/Person");

// creation d'un document dans la collection Person (people)

exports.createPerson = async (newPerson) => {
    try {
        const personToAdd = new Person(newPerson);
        await personToAdd.save(); 
        // sauvegarde dans la BD
        console.log('Personne crée avec succès', personToAdd);
    } catch (error) {
        console.log('Problème lors de la création de la personne', error);
    }
};

// INSERER PLUSIEURS
exports.insertPlusieurs = async (arr) => {
    try {console.log(arr);
        const personInsert = await Person.insertMany(arr);
        console.log('Personnes créées avec succès', personInsert);
    } catch (error) {
        console.log('Problème lors de la création des personnes', error);
    }
};

// !RECHERCHE PAR ID
exports.getOnePersonne = async (id) => {
    try {
        const personTofind = await Person.findById(id);
        if (personTofind) {
            console.log("La personne recherchée est : ", personTofind);
        } else {
            console.log("404 Not Found: Personne non trouvée");
        }
    } catch (error) {
        console.log(error);
    }
};

// !RECHERCHE PAR NAME
exports.getPersonneByName = async (name) => {
    try {
        const personTofind = await Person.findOne({ name: name });
        if (personTofind) {
            console.log("La personne recherchée est : ", personTofind);
        } else {
            console.log("404 Not Found: Personne non trouvée");
        }
    } catch (error) {
        console.log(error);
    }
};

// !RECHERCHE PAR FOOD
exports.getPersonneByFood = async (food) => {
    try {
        const personTofind = await Person.find({ favoriteFoods: food });
        if (personTofind.length > 0) {
            console.log("Les personnes recherchées sont : ", personTofind);
        } else {
            console.log("404 Not Found: Personnes non trouvées");
        }
    } catch (error) {
        console.log(error);
    }
};

// !UPDATE AGE
exports.miseAjour = async (id, age) => {
    try {
        const personToUpdate = await Person.findByIdAndUpdate(
            id,
            { $set: { age: age } },
            { new: true }
        );
        console.log("Personne mise à jour : ", personToUpdate);
    } catch (error) {
        console.log(error);
    }
};

// !UPDATE FOOD
exports.miseAjourFood = async (id, food) => {
    try {
        const personToUpdate = await Person.findByIdAndUpdate(
            id,
            { $push: { favoriteFoods: food } },
            { new: true }
        );
        console.log("Food updated!!!", personToUpdate);
    } catch (error) { console.log(error);
    }
};

// !DELETE
exports.deletePersonne = async (id) => {
    try {
        const personToDelete = await Person.findByIdAndDelete(id);
        console.log("Personne supprimée : ", personToDelete);
    } catch (error) {
        console.log(error);
    }
};

// DELETE PLUSIEURS
exports.deleteManyPersonne = async () => {
    try {
        const peopleToDelete = await Person.deleteMany({ name: name });
        console.log("Nombre de personnes supprimées : ", peopleToDelete.deletedCount);
    } catch (error) {
        console.log(error);
    }
};

// !AGREGATE
exports.chaineRecherche = async () => {
    try {
        const people = await Person.find({
            favoriteFoods: "burrito"
        })
            .sort("name")
            .limit(2)
            .select("-age")
            .exec();
        console.log("Resultat de la recherche", resultat);
    } catch (error) {
        console.log(error);
    }
};

