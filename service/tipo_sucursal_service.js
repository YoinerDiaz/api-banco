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

// Editar
module.exports.actualizarTipoSucursal = async (obj) => {
    await db.query(
        "UPDATE dbbanco.tbl_tipo_sucursal SET nombre = ? WHERE id_tipo_sucursal = ?",
        [obj.nombre, obj.id_tipo_sucursal]
    );
};