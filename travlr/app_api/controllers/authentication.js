const User = require('../models/user');
const passport = require('passport');

const register = async (req, res) => {

    const { name, email, password } = req.body;

    if (
        typeof name !== 'string' ||
        typeof email !== 'string' ||
        typeof password !== 'string' ||
        !name.trim() ||
        !email.trim() ||
        !password
    ) {
        return res.status(400).json({
            message: 'All fields required'
        });
    }

    try {
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({
                message: 'Email already registered'
            });
        }

        const user = new User();

        user.name = name;
        user.email = email;

        user.setPassword(password);

        await user.save();

        const token = user.generateJWT();

        return res.status(201).json({ token });

    } catch (err) {

        if (err.code === 11000) {
            return res.status(409).json({
                message: 'Email already registered'
            });
        }

        return res.status(500).json({
            message: 'Registration failed'
        });
    }
};

const login = (req, res, next) => {

    if (!req.body.email || !req.body.password) {
        return res.status(400).json({
            message: 'All fields required'
        });
    }

    passport.authenticate('local', (err, user, info) => {

        if (err) {
            return res.status(500).json({
                message: 'Authentication failed'
            });
        }

        if (!user) {
            return res.status(401).json({
                message: 'Incorrect email or password'
            });
        }

        const token = user.generateJWT();

        return res.status(200).json({ token });

    })(req, res, next);
};

module.exports = {
    register,
    login
};