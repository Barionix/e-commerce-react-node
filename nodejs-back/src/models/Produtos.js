const { Schema, model } = require("mongoose");

const ProdutoSchema = new Schema(
  {
    nome: {
      type: String,
      required: true,
    },
    descricao: {
      type: String,
    },
    preco: {
      type: Number,
      required: true,
    },
    precoComDesconto: {
      type: Number,
      default: 0,
    },
    categoria: {
      type: String,
      required: true,
    },
    estoque: {
      type: Number,
      required: true,
      min: 0, 
    },
    img: {
      type: [String],
      required: true,
    },
    reserva: {
      type: Boolean,
      default: false, 
    },
    visivel: {
      type: Boolean,
      default: false, 
    },
  },
  { timestamps: true }
);

module.exports = model("Produto", ProdutoSchema);
