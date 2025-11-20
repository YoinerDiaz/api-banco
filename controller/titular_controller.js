const express = require('express'),
    router = express.Router()
const service = require('../service/titular_service')
router.post('/', async (req, res) => {
    await service.registrarTitular(req.body)
    res.status(201).send('Registro Exitoso!.')
})

// NUEVO: LISTAR TODOS
router.get('/all', async (req, res) => {
    const respuesta = await service.buscarAllTitular()
    res.send(respuesta)
})

// NUEVO: ACTUALIZAR
router.put('/', async (req, res) => {
    const result = await service.actualizarTitular(req.body)

    if (result > 0)
        res.send("Titular actualizado")
    else
        res.status(400).send("No se pudo actualizar")
})


module.exports = router;