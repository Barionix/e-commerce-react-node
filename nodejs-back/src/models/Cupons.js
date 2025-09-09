const { Schema, model } = require('mongoose');

const CupomSchema = new Schema({
    code: {
        type: String,
        required: true
    },
    autor: {
        type: String,
    },
    desconto: {
        type: Number,
        required: true
    },
}, { timestamps: true });

module.exports = model('Cupons', CupomSchema);
