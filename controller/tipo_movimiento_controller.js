const express = require('express'),
    router = express.Router()
const service = require('../service/tipo_movimiento_service')
router.post('/', async (req, res) => {
    await service.registrarTipoMovimiento(req.body)
    res.status(201).send('Registro Exitoso!.')
})

router.get('/', async (req, res) => {
    const respuesta = await service.buscarTipoMovimiento()
    res.send(respuesta)
})

module.exports = router;