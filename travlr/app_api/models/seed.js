
const mongoose = require('mongoose');
const Trip = require('./travlr');
const trips = require('../../data/trips.json');

const seedDB = async () => {
    try {
        await mongoose.connect(
            'mongodb://127.0.0.1/travlr'
        );

        // Clear existing trip records
        await Trip.deleteMany({});

        // Insert the sample trip records
        await Trip.insertMany(trips);

        console.log(
            `Successfully seeded ${trips.length} trips`
        );
    } catch (err) {
        console.error('Database seeding failed:', err);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
};

seedDB();
