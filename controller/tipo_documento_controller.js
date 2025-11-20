const express = require('express'),
    router = express.Router()
const service = require('../service/tipo_documento_service')


router.post('/', async (req, res) => {
  try {
    console.log("POST /tipodocumento body:", req.body); // <-- ver qué llega
    const insertId = await service.registrarTipoDocumento(req.body);
    // responde JSON claro
    return res.status(201).json({ message: 'Registro Exitoso', id: insertId });
  } catch (err) {
    console.error("ERROR POST /tipodocumento:", err.message || err);
    return res.status(500).json({ error: err.message || 'Error interno' });
  }
});


router.get('/', async(req, res) =>{
    const respuesta = await service.buscarTipoDocumento()
    res.send(respuesta)
})


router.put('/', async (req, res) => {
    const result = await service.actualizarTipoDocumento(req.body)

    if (result > 0)
        res.send("Tipo documento actualizado")
    else
        res.status(400).send("No se pudo actualizar")
})

module.exports = router;