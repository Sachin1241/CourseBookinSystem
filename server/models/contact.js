// File: server/model/contact.js
const mongoose = require("mongoose");

const contactSchema = mongoose.Schema({
    name: {
        type: String
    }
});

const contactModel = mongoose.model('contact', contactSchema);
module.exports = contactModel;
