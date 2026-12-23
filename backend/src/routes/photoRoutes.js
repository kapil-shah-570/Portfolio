const createCollectionRoutes = require('./createCollectionRoutes');
const photoController = require('../controllers/photoController');

module.exports = createCollectionRoutes(photoController);
