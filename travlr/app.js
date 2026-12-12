require('dotenv').config();

var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var hbs = require('hbs');

const passport = require('passport');
require('./app_api/config/passport');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var travelRouter = require('./app_server/routes/index');
var apiRouter = require('./app_api/routes/index');

// Initialize MongoDB connection
require('./app_api/models/db');

var app = express();

// Configure CORS
app.use('/api', function(req, res, next) {
    res.header('Access-Control-Allow-Origin', 'http://localhost:4200');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');

    if (req.method === 'OPTIONS') {
        return res.sendStatus(200);
    }

    next();
});

// View engine setup
app.set('views', [
    path.join(__dirname, 'app_server', 'views'),
    path.join(__dirname, 'views')
]);

app.set('view engine', 'hbs');

hbs.registerPartials(
    path.join(__dirname, 'app_server', 'views', 'partials')
);

// Express middleware
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// Application routes
app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/', travelRouter);

// Initialize Passport authentication
app.use(passport.initialize());

// API routes
app.use('/api', apiRouter);

// Catch 404 and forward to error handler
app.use(function(req, res, next) {
    next(createError(404));
});

// JWT authentication error handler
app.use(function(err, req, res, next) {
    if (err.name === 'UnauthorizedError') {
        return res.status(401).json({
            message: 'Unauthorized: Valid token required'
        });
    }

    next(err);
});

// General error handler
app.use(function(err, req, res, next) {
    res.locals.message = err.message;
    res.locals.error = req.app.get('env') === 'development' ? err : {};

    res.status(err.status || 500);
    res.render('error');
});

module.exports = app;