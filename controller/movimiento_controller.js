const express = require('express'),
    router = express.Router()
const service = require('../service/movimiento_service')

router.post('/', async (req, res) => {
    await service.registrarMovimiento(req.body)
    res.status(201).send('Registro Exitoso!.')
})

// Listar todos
router.get('/all', async (req, res) => {
    const respuesta = await service.buscarAllMovimiento();
    res.send(respuesta);
});

// Buscar por ID
router.get('/:id', async (req, res) => {
    const respuesta = await service.buscarMovimientoPorId(req.params.id);
    res.send(respuesta);
});

// Editar movimiento
router.put('/:id', async (req, res) => {
    await service.actualizarMovimiento(req.params.id, req.body);
    res.status(200).send('Actualizado exitosamente');
});

module.exports = router;


module.exports = router;