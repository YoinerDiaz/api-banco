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

// Editar
router.put('/', async (req, res) => {
    try {
        await service.actualizarTipoSucursal(req.body);
        res.status(200).send('Actualizado Exitosamente!');
    } catch (err) {
        console.error(err);
        res.status(500).send('Error al actualizar.');
    }
});

module.exports = router;