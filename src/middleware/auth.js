const models = require('../models');

const isAuthenticated = (req, res, next) => {
    if (req.session.user) {
        return next();
    }
    res.redirect('/login');
};

const isAdmin = (req, res, next) => {
    if (req.session.user && req.session.user.role === 'admin') {
        return next();
    }
    res.status(403).send('Unauthorized');
};

const isStaff = (req, res, next) => {
    if (req.session.user && (req.session.user.role === 'admin' || req.session.user.role === 'staff')) {
        return next();
    }
    res.status(403).send('Unauthorized');
};

module.exports = {
    isAuthenticated,
    isAdmin,
    isStaff
};
