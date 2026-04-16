const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connexion à la base de données réussie');
    } catch (error) {
        console.error('Erreur de connexion à la base de données:', error);
        process.exit(1);
        // Arrête le processus en cas d'erreur de connexion
    }
};

module.exports = connectDB;