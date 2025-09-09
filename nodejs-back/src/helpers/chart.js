const ChartModel = require('../models/Chart');

async function generateChartCode() {
  const alphabet = Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i));

  const getRandomCode = (length = 5) => {
    return Array.from({ length }, () =>
      alphabet[Math.floor(Math.random() * alphabet.length)]
    ).join('');
  };

  const code = getRandomCode();

  // Usa await para pegar o resultado da consulta
  const alreadyExists = await ChartModel.findOne({ code: code });

  if (!alreadyExists) {
    return code;
  } else {
    return generateChartCode(); // recursão para tentar outro código
  }
}

// Exporta a função, sem executar
exports.generateChartCode = generateChartCode;
