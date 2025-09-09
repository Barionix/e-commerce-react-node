const express = require('express');
const router = express.Router();
const controller = require('../controllers/produtosController')
const { decodeIDToken } = require('../middlewares/auth')
const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage });

router.post('/cadastrarProduto',  upload.array('img', 6), controller.cadastrarProduto);
router.post('/editarProduto/:id',  upload.array('img', 6), controller.editarProduto);
router.get('/listarProdutos', controller.listarProdutos);
router.get('/calcEstoque', controller.calcEstoque);
router.get('/getProductByID/:id', controller.getProductByID);
router.get('/getChartByID/:code', controller.getChartByID);
router.post('/publishChart', upload.array('img', 6),  controller.publishChart);
router.post('/confirmSale', upload.array('img', 6),  controller.confirmSale);

router.use(async (req, res, next) => {
  try {
    await decodeIDToken(req, res, next);
  } catch (err) {
    res.status(401).json({ error: err.message });
  }
})


module.exports = router;
