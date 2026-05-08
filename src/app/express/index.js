const express = require('express');
const {join} = require('path');


const mountMiddleware = require('./middleware');
const mountRoutes = require('./routes');


function createApp({config, env}) {
    const app = express();

    // Configure PUG
    app.set('views', join(__dirname, '..'));
    app.set('view engine', 'pug');

    // Mount middleware and routes
    mountMiddleware(app, env);
    mountRoutes(app, config);

    return app;
}

module.exports = createApp;