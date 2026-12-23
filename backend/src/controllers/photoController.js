const createCollectionController = require('./createCollectionController');
const photoModel = require('../models/photoModel');

module.exports = createCollectionController(photoModel);
