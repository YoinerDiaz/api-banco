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

router.get('/all', async (req, res) => {
    const respuesta = await service.buscarSucursalAll()
    res.send(respuesta)
})


router.put('/', async (req, res) => {
    const result = await service.actualizarSucursal(req.body)

    if (result > 0)
        res.send("Sucursal actualizada")
    else
        res.status(400).send("No se pudo actualizar")
})
module.exports = router;