// controllers/caixaController.js
const mongoose = require("mongoose");
const Movimentacao = require("../models/Movimentacoes");
const Caixa = require("../models/Caixa");
const CupomModel = require("../models/Cupons");

// CADASTRAR MOVIMENTAÇÃO E ATUALIZAR CAIXA

exports.cadastrarMovimentacao = async (req, res) => {
  try {
    const { tipo, nome, descricao, valor } = req.body;
    console.log("-----------------------", req.body);
    // Cria movimentação
    const novaMovimentacao = new Movimentacao({
      tipo,
      nome,
      descricao,
      valor,
      data: new Date(),
    });
    await novaMovimentacao.save();

    // Atualiza o caixa
    let caixa = await Caixa.findOne();
    if (!caixa) {
      caixa = new Caixa({ saldoTotal: 0, saldoEstimado: 0 });
    }

    if (tipo === "entrada") {
      caixa.saldoTotal += valor;
      caixa.saldoEstimado += valor;
    } else {
      caixa.saldoTotal -= valor;
      caixa.saldoEstimado -= valor;
    }

    await caixa.save();

    return res.status(201).json({
      message: "Movimentação cadastrada e caixa atualizado com sucesso",
      movimentacao: novaMovimentacao,
      caixa,
    });
  } catch (error) {
    console.error("Erro ao cadastrar movimentação:", error);
    return res.status(500).json({ message: "Erro ao cadastrar movimentação", error });
  }
};

// LISTAR TODAS MOVIMENTAÇÕES
exports.listarMovimentacoes = async (req, res) => {
 
  try {
    const movimentacoes = await Movimentacao.find().sort({ data: -1 });
    return res.status(200).json(movimentacoes);
  } catch (error) {
    console.error("Erro ao listar movimentações:", error);
    return res.status(500).json({ message: "Erro ao listar movimentações", error });
  }
};

exports.validarCupom = async (req, res) => {
  const { codigo } = req.query

  try {
    const cupom = await CupomModel.findOne({code: codigo})
    return res.status(200).json(cupom);
  } catch (error) {
    console.error("Erro ao listar cupom:", error);
    return res.status(500).json({ message: "Erro ao validar cupom", error });
  }
};

exports.listarCupons = async (req, res) => {
  try {
    const cupons = await CupomModel.find().sort({ data: -1 });
    return res.status(200).json(cupons);
  } catch (error) {
    console.error("Erro ao listar movimentações:", error);
    return res.status(500).json({ message: "Erro ao listar movimentações", error });
  }
};


// OBTER SALDO DO CAIXA
exports.obterCaixa = async (req, res) => {
  try {
    let caixa = await Caixa.findOne();
    if (!caixa) {
      caixa = new Caixa({ saldoTotal: 0, saldoEstimado: 0 });
      await caixa.save();
    }
    return res.status(200).json(caixa);
  } catch (error) {
    console.error("Erro ao obter caixa:", error);
    return res.status(500).json({ message: "Erro ao obter caixa", error });
  }
};

// DELETAR MOVIMENTAÇÃO E ATUALIZAR CAIXA
exports.deletarMovimentacao = async (req, res) => {
  try {
    const { id } = req.params;
    const movimentacao = await Movimentacao.findById(id);
    if (!movimentacao) {
      return res.status(404).json({ message: "Movimentação não encontrada" });
    }

    // Atualiza o caixa antes de deletar
    const caixa = await Caixa.findOne();
    if (movimentacao.tipo === "entrada") {
      caixa.saldoTotal -= movimentacao.valor;
      caixa.saldoEstimado -= movimentacao.valor;
    } else {
      caixa.saldoTotal += movimentacao.valor;
      caixa.saldoEstimado += movimentacao.valor;
    }
    await caixa.save();

    await movimentacao.deleteOne();

    return res.status(200).json({ message: "Movimentação deletada e caixa atualizado", caixa });
  } catch (error) {
    console.error("Erro ao deletar movimentação:", error);
    return res.status(500).json({ message: "Erro ao deletar movimentação", error });
  }
};

// ATUALIZAR MOVIMENTAÇÃO
exports.editarMovimentacao = async (req, res) => {
  try {
    const { id } = req.params;
    const { tipo, nome, descricao, valor } = req.body;

    const movimentacao = await Movimentacao.findById(id);
    if (!movimentacao) {
      return res.status(404).json({ message: "Movimentação não encontrada" });
    }

    // Ajusta o saldo do caixa antes de atualizar
    const caixa = await Caixa.findOne();
    if (movimentacao.tipo === "entrada") caixa.saldoTotal -= movimentacao.valor;
    else caixa.saldoTotal += movimentacao.valor;

    if (tipo === "entrada") caixa.saldoTotal += valor;
    else caixa.saldoTotal -= valor;

    movimentacao.tipo = tipo;
    movimentacao.nome = nome;
    movimentacao.descricao = descricao;
    movimentacao.valor = valor;

    await movimentacao.save();
    await caixa.save();

    return res.status(200).json({ message: "Movimentação atualizada", movimentacao, caixa });
  } catch (error) {
    console.error("Erro ao atualizar movimentação:", error);
    return res.status(500).json({ message: "Erro ao atualizar movimentação", error });
  }
};


exports.cadastrarCupom = async (req, res) => {
  console.log("REQ BODY:", req.body);
  const cupom = new   CupomModel({
    code: req.body.code,
    autor: req.body.autor,
    desconto: req.body.desconto,
  });

  try {
    await cupom.save();
    return res.status(201).send(cupom);
  } catch (error) {
    console.error("Erro ao cadastrar cupom:", error);
    return res.status(500).send({ message: "Erro ao cadastrar cupom." });
  }
};