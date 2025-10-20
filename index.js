const express = require('express');
const cors = require('cors');

const RouteNotFoundErrorMiddleware = require('./middlewares/routenotfounderror.middleware');
const UnhandledErrorMiddleware = require('./middlewares/unhandlederror.middleware');
const app = express();

// Initialize sequelize

app.use(express.json());
app.use(cors());

// Mount the routes
app.use(require('./routes'));
app.use(RouteNotFoundErrorMiddleware);
app.use(UnhandledErrorMiddleware);

app.listen(3000, () => {
    console.log(`Server started listening on port: 3000`);
});