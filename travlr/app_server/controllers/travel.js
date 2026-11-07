
const travel = (req, res) => {
    res.render('travel', {
        title: 'Travlr Getaways',
        layout: 'layout'
    });
};

module.exports = {
    travel
};
