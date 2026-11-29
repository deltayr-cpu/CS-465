
const tripsEndpoint = 'http://localhost:3000/api/trips';

const travel = async (req, res, next) => {
    try {
        const response = await fetch(tripsEndpoint);

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const trips = await response.json();

        res.render('travel', {
            title: 'Travlr Getaways',
            layout: 'layout',
            trips: trips
        });

    } catch (err) {
        next(err);
    }
};

module.exports = {
    travel
};
