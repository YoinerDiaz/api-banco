const express = require('express'),
    router = express.Router()
const service = require('../service/prestamo_service')
router.post('/', async (req, res) => {
    await service.registrarPrestamo(req.body)
    res.status(201).send('Registro Exitoso!.')
})


module.exports = router;