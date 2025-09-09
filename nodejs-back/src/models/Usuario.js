const { Schema, model, mongoose } = require('mongoose');

const UsuarioSchema = new Schema({
    email: {
        type: String, 
    },
    password: {
        type: String, 
    },
    tipo: {
        type: String, 
        enum: ['admin', 'usuario']
    },
}, { timestamps: true });

module.exports = model('Usuarios', UsuarioSchema);