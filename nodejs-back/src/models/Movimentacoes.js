const mongoose = require("mongoose");
const { Schema } = mongoose;

const MovimentacaoSchema = new Schema({
  tipo: {
    type: String,
    enum: ["entrada", "saida"],
    required: true,
  },
  nome: {
    type: String,
    required: true,
    trim: true,
  },
  descricao: {
    type: String,
    trim: true,
  },
  valor: {
    type: Number,
    required: true,
  },
  data: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Movimentacao", MovimentacaoSchema);
