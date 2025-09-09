const mongoose = require("mongoose");
const { Schema } = mongoose;

const CaixaSchema = new Schema({
  saldoTotal: {
    type: Number,
    required: true,
    default: 0,
  },
  saldoEstimado: {
    type: Number,
    required: true,
    default: 0,
  },
  dataAtualizacao: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Caixa", CaixaSchema);
