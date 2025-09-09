const { Schema, model } = require('mongoose');

const ChartSchema = new Schema({
    code: {
        type: String,
        required: true
    },
    nome: {
        type: String,
    },
    chartJSON: {
        type: String,
    },
    preco: {
        type: Number,
        required: true
    },
}, { timestamps: true });

module.exports = model('Chart', ChartSchema);
