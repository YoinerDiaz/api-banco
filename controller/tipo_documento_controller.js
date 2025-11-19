const express = require('express'),
    router = express.Router()
const service = require('../service/tipo_documento_service')
router.post('/', async (req, res) => {
    await service.registrarTipoDocumento(req.body)
    res.status(201).send('Registro Exitoso!.')
})

router.get('/', async(req, res) =>{
    const respuesta = await service.buscarTipoDocumento()
    res.send(respuesta)
})
module.exports = router;