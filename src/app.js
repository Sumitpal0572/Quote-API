const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const swaggerUi = require('swagger-ui-express');
const swaggerJSDoc = require('swagger-jsdoc');

const quoteRoutes = require('./routes/quoteRoutes');
const loggerMiddleware = require('./middleware/logger');

const app = express();

// When behind a proxy/load balancer (Heroku, Render, Nginx), trust X-Forwarded-For
app.set('trust proxy', true);

app.use(helmet());
app.use(cors());
app.use(express.json());

// Access logs (remote addr, method, url, status, response time)
app.use(morgan(':remote-addr :method :url :status :response-time ms'));

// Our custom structured logger (logs IP + final status)
app.use(loggerMiddleware);

// Routes
app.use('/api', quoteRoutes);

// Swagger/OpenAPI (Bonus)
const swaggerSpec = swaggerJSDoc({
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Quote API',
            version: '1.0.0',
            description: 'Random inspirational quote API with IP-based rate limiting'
        },
        servers: [{ url: 'http://localhost:' + (process.env.PORT || 3000) }]
    },
    apis: ['./src/routes/*.js']
});

app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get('/', (_req, res) => {
    res.json({ message: 'Welcome to Quote API. See /api/quote or /docs' });
});

module.exports = app;
