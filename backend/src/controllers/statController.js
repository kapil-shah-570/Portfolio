const createCollectionController = require('./createCollectionController');
const statModel = require('../models/statModel');

module.exports = createCollectionController(statModel);
