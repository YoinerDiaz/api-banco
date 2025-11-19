const express = require('express'),
    router = express.Router()
const service = require('../service/tipo_cuenta_service')

router.post('/', async (req, res) => {
    await service.registrarTipoCuenta(req.body)
    res.status(201).send('Registro Exitoso!.')
})

router.get('/', async (req, res) => {
    const respuesta = await service.buscarTipoCuenta()
    res.send(respuesta)
})

module.exports = router;