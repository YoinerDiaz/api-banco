const express = require('express'),
    router = express.Router()
const service = require('../service/prestamo_service')
router.post('/', async (req, res) => {
    await service.registrarPrestamo(req.body)
    res.status(201).send('Registro Exitoso!.')
})

router.get('/', async (req, res) => {
    const data = await service.buscarAllPrestamo()
    res.send(data)
})

router.put('/', async (req, res) => {
    const result = await service.actualizarPrestamo(req.body)
    
    if (result > 0)
        res.send("Prestamo actualizado")
    else
        res.status(400).send("No se pudo actualizar")
})


module.exports = router;