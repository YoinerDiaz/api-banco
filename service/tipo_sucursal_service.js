const db = require('../db')
//Registrar un usuario

module.exports.registrarTipoSucursal = async (obj) => {
    const [[[{registro}]]] = await db.query("insert into dbbanco.tbl_tipo_sucursal values (null,?)",
        [
            obj.nombre
            
        ])
    return registro;
}

module.exports.buscarTipoSucursal = async () => {
    const [registro] = await db.query("select * from dbbanco.tbl_tipo_sucursal;")
    return registro;
}