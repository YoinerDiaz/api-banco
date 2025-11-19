const express = require('express'),
    router = express.Router()
const service = require('../service/movimiento_service')

router.post('/', async (req, res) => {
    await service.registrarMovimiento(req.body)
    res.status(201).send('Registro Exitoso!.')
})


module.exports = router;