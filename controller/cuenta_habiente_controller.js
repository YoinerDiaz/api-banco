const express = require('express'),
    router = express.Router()
const service = require('../service/cuenta_habiente_service')
router.post('/', async (req, res) => {
    await service.registrarCuentaHabiente(req.body)
    res.status(201).send('Registro Exitoso!.')
})

router.get('/', async (req, res) =>{
    const resultado = await service.buscarCuentaHabiente();
    res.send(resultado);
})

router.get('/all', async (req, res) =>{
    const resultado = await service.buscarAllCuentaHabiente();
    res.send(resultado);
})

// Editar cuenta habiente
router.put('/:id', async (req, res) => {
    const body = req.body;
    body.id_cuenta_habiente = req.params.id;

    const updated = await service.editarCuentaHabiente(body);

    if (!updated) {
        return res.status(400).send("No se pudo actualizar");
    }

    res.send("Actualizado correctamente");
});


module.exports = router;