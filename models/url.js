const mongoose = require('mongoose');

const urlSchema = new mongoose.Schema({
  shortId: {
    type: String,      // fixed
    required: true,
    unique: true,
  },
  redirectURL: {
    type: String,
    required: true,
  },
  totalClick: {
    type: String,      // fixed (was stringify)
    required: true,
  },
}, { timestamps: true });

const URL = mongoose.model('url', urlSchema);
module.exports = URL;
