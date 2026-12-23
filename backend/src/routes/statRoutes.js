const createCollectionRoutes = require('./createCollectionRoutes');
const statController = require('../controllers/statController');

module.exports = createCollectionRoutes(statController);
