const express = require('express');
const router = express.Router();
const controller = require('../controllers/authController')

router.post('/login', controller.login);
router.post('/cadastrarAdmin', controller.cadastrarAdmin);
router.post('/cadastrarUsuario', controller.cadastrarUsuario);

router.get('/test', function (req, res, next) {
    res.status(200).send({
        title: "auth raw func",
        version: "0.0.1"
    });
});
module.exports = router;
