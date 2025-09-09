const { Schema, model } = require('mongoose');

const SalesSchema = new Schema({
    code: {
        type: String,
        required: true
    },
    nome: {
        type: String,
    },
    chart: {
        type: String,
    },
    preco: {
        type: Number,
        required: true
    },
    valorFinal: {
        type: Number,
    },
    status: {
        type: String,
        default: 'Pending'
    }
}, { timestamps: true });

module.exports = model('Sales', SalesSchema);
