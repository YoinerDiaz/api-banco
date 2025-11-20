const express = require('express'),
router = express.Router()
const service = require('../service/cuenta_service')


router.post('/', async (req, res) => {
    await service.registrarCuenta(req.body)
    res.status(201).send('Registro Exitoso!.')
})


module.exports = router;

//buscar cuenta
router.get('/', async (req, res) => {
    const respuesta = await service.buscarCuenta()
    res.send(respuesta);
})

// Listar todas
router.get('/all', async (req, res) => {
    const respuesta = await service.buscarAllCuenta();
    res.send(respuesta);
});

// Buscar por ID
router.get('/:id', async (req, res) => {
    const respuesta = await service.buscarCuentaPorId(req.params.id);
    res.send(respuesta);
});

// Actualizar
router.put('/:id', async (req, res) => {
    await service.actualizarCuenta(req.params.id, req.body);
    res.send("Cuenta actualizada correctamente");
});

module.exports = router;

