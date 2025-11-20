const express = require('express'),
    router = express.Router()
const service = require('../service/tipo_cuenta_service')

router.post('/', async (req, res) => {
    await service.registrarTipoCuenta(req.body)
    res.status(201).send('Registro Exitoso!.')
})

router.get('/', async (req, res) => {
    const respuesta = await service.buscarTipoCuenta()
    res.send(respuesta)
})

// Editar
router.put('/', async (req, res) => {
    try {
        await service.editarTipoCuenta(req.body);
        res.status(200).send('Actualización exitosa!');
    } catch (error) {
        console.error(error);
        res.status(500).send('Error al actualizar tipo de cuenta.');
    }
});

module.exports = router;