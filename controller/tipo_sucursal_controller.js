const express = require('express'),
    router = express.Router()
const service = require('../service/tipo_sucursal_service')

router.post('/', async (req, res) => {
    await service.registrarTipoSucursal(req.body)
    res.status(201).send('Registro Exitoso!.')
})

router.get('/', async (req, res) => {
    const respuesta = await service.buscarTipoSucursal()
    res.send(respuesta);
})
module.exports = router;