const mongoose = require('mongoose');


const datasetSchema = new mongoose.Schema({
filename: String,
uploadedBy: String,
createdAt: { type: Date, default: Date.now }
});


module.exports = mongoose.model('Dataset', datasetSchema);