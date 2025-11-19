const express = require('express'),
    router = express.Router()
const service = require('../service/ciudad_service')
router.post('/', async (req, res) => {
    await service.registrarCiudad(req.body)
    res.status(201).send('Registro Exitoso!.')
})


module.exports = router;

//buscar ciudad
router.get('/', async (req, res) => {
    const respuesta = await service.buscarCiudad()
    res.send(respuesta);
})
module.exports = router;