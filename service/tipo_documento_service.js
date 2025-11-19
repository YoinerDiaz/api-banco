const db = require('../db')
//Registrar un usuario

module.exports.registrarTipoDocumento = async (obj) => {
    const [[[{registro}]]] = await db.query("insert into dbbanco.tbl_tipo_documento values (null,?,?)",
        [
            obj.tipo_documento,
            obj.sigla
            
        ])
    return registro;
}

module.exports.buscarTipoDocumento = async () => {
    const [registro] = await db.query("select * from dbbanco.tbl_tipo_documento;")
    return registro;
}