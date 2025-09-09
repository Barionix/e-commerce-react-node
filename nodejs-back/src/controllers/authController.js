
let usuarioModel = require('../models/Usuario')
const jwt = require('jsonwebtoken');
exports.login = async(req, res) => {
    // add hash md5   
    console.log("=========", req.body)
    const usuario = await usuarioModel.findOne({email: req.body.email, password: req.body.password})
    if (usuario) {
        let id = usuario._id 
        const token = jwt.sign({usuario}, "aaaa", {
            expiresIn: 3600
          });
          usuario.password = ""

          return res.json({ auth: true, token: token, user: usuario });
    }

    return res.status(500).send("Login recusado!");
};

exports.cadastrarAdmin = async (req, res) => {
    const { email, password } = req.body
   
    try {
        const usuario = new usuarioModel({
            email,
            password,
            tipo: "admin"
        })
    
        await usuario.save()
    
        res.status(201).send(usuario);
    } catch (err) {
        console.log(err)
        return res.status(500).send({error: err})
    }
};



exports.cadastrarUsuario = async (req, res) => {
    const { email, password } = req.body
   
    try {
        const usuario = new usuarioModel({
            email,
            password,
            tipo: "usuario"
        })
    
        await usuario.save()
    
        res.status(201).send(usuario);
    } catch (err) {
        console.log(err)
        return res.status(500).send({error: err})
    }
};



