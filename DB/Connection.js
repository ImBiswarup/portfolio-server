const mongoose = require('mongoose');

const mongoDB = (url) => {
    mongoose.connect(url);
    const db = mongoose.connection;

    db.on('error', console.error.bind(console, 'MongoDB connection error:'));
    db.once('open', () => {
        console.log('Connected to MongoDB');
    });

}
module.exports = mongoDB;