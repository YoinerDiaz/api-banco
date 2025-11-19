const express = require('express'),
    router = express.Router()
const service = require('../service/titular_service')
router.post('/', async (req, res) => {
    await service.registrarTitular(req.body)
    res.status(201).send('Registro Exitoso!.')
})


module.exports = router;