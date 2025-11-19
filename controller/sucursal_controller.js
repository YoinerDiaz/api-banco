const express = require('express'),
    router = express.Router()
const service = require('../service/sucursal_service')
router.post('/', async (req, res) => {
    await service.registrarSucursal(req.body)
    res.status(201).send('Registro Exitoso!.')
})

router.get('/', async (req, res) => {
    const respuesta = await service.buscarSucursal()
    res.send(respuesta)
})
module.exports = router;