const express = require('express'),
    router = express.Router()
const service = require('../service/cuenta_service')
router.post('/', async (req, res) => {
    await service.registrarCuenta(req.body)
    res.status(201).send('Registro Exitoso!.')
})


module.exports = router;

//buscar cuenta
router.get('/', async (req, res) => {
    const respuesta = await service.buscarCuenta()
    res.send(respuesta);
})
module.exports = router;

