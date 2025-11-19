const express = require('express'),
    app = express(),
    bodyparser = require('body-parser');
require('express-async-errors')

const db = require('./db')
//Rutas
cuenta_habiente = require('./controller/cuenta_habiente_controller')
ciudad = require('./controller/ciudad_controller')
tipo_documento = require('./controller/tipo_documento_controller')
tipo_movimiento = require('./controller/tipo_movimiento_controller')
tipo_sucursal = require('./controller/tipo_sucursal_controller')
sucursal = require('./controller/sucursal_controller')
tipo_cuenta = require('./controller/tipo_cuenta_controller')
prestamo = require('./controller/prestamo_controller')
cuenta = require('./controller/cuenta_controller')
titular = require('./controller/titular_controller')
movimiento = require('./controller/movimiento_controller')
//Config
var cors = require('cors');
app.use(cors());
app.use(bodyparser.json())

app.use('/user', cuenta_habiente)
app.use('/ciudad', ciudad)
app.use('/tipodocumento', tipo_documento)
app.use('/tipomovimiento', tipo_movimiento)
app.use('/tiposucursal', tipo_sucursal)
app.use('/sucursal', sucursal)
app.use('/tipocuenta', tipo_cuenta)
app.use('/prestamo', prestamo)
app.use('/cuenta', cuenta)
app.use('/titular', titular)
app.use('/movimiento', movimiento)
app.use((err, req, res, next) => {
    console.log(req);
    console.log("SQL ERROR:", err.sqlMessage);
    res.status(err.status || 200).send('Inscripcion exitosa!')
})
db.query("SELECT 1")
    .then(() => {
        console.log('Conexion a la Base de Datos.')
        app.listen(5000,
            () => console.log('Servidor iniciado 5000'))
    })
    .catch(err => console.log('No se conecto la base de datos. \n' + err))