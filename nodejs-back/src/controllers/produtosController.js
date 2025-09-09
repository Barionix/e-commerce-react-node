const express = require("express");
const mongoose = require("mongoose");
const multer = require("multer");
const path = require("path");
const ProdutoModel = require("../models/Produtos");
const chartHelper = require("../helpers/chart");
const ChartModel = require("../models/Chart");
const SalesModel = require("../models/Sales");
const Sales = require("../models/Sales");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

exports.cadastrarProduto = async (req, res) => {
  if (!req.files || req.files.length === 0) {
    return res
      .status(400)
      .send({ message: "Pelo menos uma imagem é obrigatória." });
  }

  const imagensPaths = req.files.map((file) => file.path);

  const produto = new ProdutoModel({
    nome: req.body.nome,
    descricao: req.body.descricao,
    preco: req.body.preco,
    precoComDesconto: req.body.precoComDesconto,
    categoria: req.body.categoria,
    estoque: req.body.estoque,
    img: imagensPaths, // array de paths
    reserva: req.body.reserva === "true",
    visivel: req.body.visivel === "true",
  });

  try {
    await produto.save();
    return res.status(201).send(produto);
  } catch (error) {
    console.error("Erro ao cadastrar produto:", error);
    return res.status(500).send({ message: "Erro ao cadastrar produto." });
  }
};

exports.editarProduto = async (req, res) => {
  try {
    const { id } = req.params; // ID do produto passado na URL
    const produto = await ProdutoModel.findOne({
      _id: new mongoose.Types.ObjectId(id),
    });
    let imagensPaths = req.files.map((file) => file.path);

    if (!req.files || req.files.length === 0) {
      imagensPaths = produto.img; // mantém as imagens atuais
    }

    if (!produto) {
      return res.status(404).send({ message: "Produto não encontrado." });
    }

    let precoComDesconto = parseFloat(req.body.precoComDesconto);

    // Se não for número válido, defina undefined ou algum valor padrão
    if (isNaN(precoComDesconto)) {
      precoComDesconto = undefined; // ou 0, dependendo do que faz sentido
    }

    produto.precoComDesconto = precoComDesconto;

    // Atualiza campos enviados no body
    if (req.body.nome) produto.nome = req.body.nome;
    if (req.body.descricao) produto.descricao = req.body.descricao;
    if (req.body.preco) produto.preco = req.body.preco;
    if (req.body.precoComDesconto) produto.precoComDesconto = precoComDesconto;
    if (req.body.categoria) produto.categoria = req.body.categoria;
    if (req.body.estoque) produto.estoque = req.body.estoque;
    if (req.body.reserva !== undefined) {
      produto.reserva = req.body.reserva === "true";
    }
    if (req.body.visivel !== undefined) {
      produto.reserva = req.body.visivel === "true";
    }
    produto.img = imagensPaths; // (substitui todas)

    await produto.save();
    return res.status(200).send(produto);
  } catch (error) {
    console.error("Erro ao editar produto:", error);
    return res.status(500).send({ message: "Erro ao editar produto." });
  }
};

exports.listarProdutos = async (req, res) => {
  try {
    const produtos = await ProdutoModel.find({});
    return res.status(201).send(produtos);
  } catch (error) {
    return res.status(500).send({ message: "Erro ao cadastrar produto." });
  }
};

const fs = require("fs");

exports.calcEstoque = async (req, res) => {
  try {
    const produtos = await ProdutoModel.find({});
    let totalPrice = 0;
    let amount = produtos.length;
    let amountItens = 0;
    let productList = [];
    let stockWorth = 0;
    let stockall = 0;
    for (let produto of produtos) {
      if (!produto.nome.includes("(and)")) {
        if (produto.precoComDesconto && produto.precoComDesconto > 0) {

          stockWorth += produto.precoComDesconto * produto.estoque;
        } else {
          stockWorth += produto.preco * produto.estoque;
        }
      } else {
       
        if (produto.precoComDesconto && produto.precoComDesconto > 0) {
          stockall += produto.precoComDesconto * produto.estoque;
        } else {
          stockall += produto.preco * produto.estoque;
        }
      }


      let productSome = produto.preco * produto.estoque;
      totalPrice += productSome;
      amountItens += produto.estoque;
      productList.push({ name: produto.nome, estoque: produto.estoque });
    }
          console.log(`Preço do estoque do Setão é: ${stockWorth} R$`);
      console.log(`Preço do estoque do Setão + andrea é: ${stockWorth + stockall} R$`);

      console.log(`O pedido total foi de: 1425.00 R$`);
      console.log(`O pedido com abate com foi de 998.80 R$ `);
      console.log(`O lucro vendendo tudo é de ${stockWorth - 998.8} R$ `);
    let priceAverage = totalPrice / amount;
    return res.status(200).send({
      total: totalPrice,
      amount: amount,
      average: priceAverage,
      amountItens: amountItens,
      productList: productList,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({ message: "Erro ao cadastrar produto." });
  }
};

exports.getProductByID = async (req, res) => {
  try {
    const produto = await ProdutoModel.findOne({
      _id: new mongoose.Types.ObjectId(req.params.id),
    });
    return res.status(201).send(produto);
  } catch (error) {
    console.log(error, req.params);
    return res.status(500).send({ message: "Erro ao cadastrar produto." });
  }
};

exports.getChartByID = async (req, res) => {
  try {
    const code = await ChartModel.findOne({ code: req.params.code });
    return res.status(201).send(code);
  } catch (error) {
    console.log(error, req.params);
    return res.status(500).send({ message: "Erro ao cadastrar produto." });
  }
};

exports.publishChart = async (req, res) => {
  try {
    const code = await chartHelper.generateChartCode();
    let preco = req.body.preco;
    /*  if (req.body.cupom) {
      const CupomModel = require("../models/Cupons");
      const cupom = await CupomModel.findOne({ code: req.body.cupom });
      if (cupom && cupom.desconto && cupom.desconto > 0) {
        preco = req.body.preco - ( (cupom.desconto / 100) * req.body.preco);
      }
    } */
    chart = new ChartModel({
      code: code,
      chartJSON: req.body.chart,
      preco: preco,
      nome: req.body.nome,
    });

    await chart.save();

    return res.status(201).json(chart.code);
  } catch (error) {
    console.log(error);
    return res.status(403).json("Erro ao publicar carrinho");
  }
};

exports.confirmSale = async (req, res) => {
  try {
    const sales = new SalesModel({
      code: req.body.code,
      chart: req.body.chart,
      preco: req.body.preco,
      nome: req.body.nome,
      status: req.body.status,
      valorFinal: req.body.valorFinal,
    });

    const chart = JSON.parse(req.body.chart);

    // Itera pelos produtos do carrinho e atualiza o estoque no banco
    for (const product of chart) {
      await ProdutoModel.updateOne(
        { _id: new mongoose.Types.ObjectId(product._id) },
        { $inc: { estoque: -1 } } // diminui 1 do estoque
      );
    }

    await sales.save();

    return res.json("Compra confirmada com sucesso!");
  } catch (error) {
    console.error(error);
    return res.status(403).json("Erro ao confirmar compra");
  }
};
