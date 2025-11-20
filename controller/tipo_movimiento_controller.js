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


// Buscar por ID
router.get('/:id', async (req, res) => {
    const respuesta = await service.buscarPorId(req.params.id);
    res.send(respuesta);
});

// Actualizar
router.put('/:id', async (req, res) => {
    await service.actualizarTipoMovimiento(req.params.id, req.body);
    res.send('Registro actualizado con éxito');
});

module.exports = router;