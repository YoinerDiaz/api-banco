const db = require('../db')
//Registrar un usuario

module.exports.registrarSucursal = async (obj) => {
    const [[[{registro}]]] = await db.query("insert into dbbanco.tbl_sucursal values (null,?,?,?,?,?,?)",
        [
            obj.nombre,
            obj.fk_tbl_ciudad,
            obj.fk_tbl_tipo_sucursal,
            obj.direccion,
            obj.telefono,
            obj.horario
            
        ])
    return registro;
}

module.exports.buscarSucursal = async () => {
    const [registros] = await db.query("select id_sucursal, nombre from dbbanco.tbl_sucursal;");
    return registros;

}

module.exports.buscarAllSucursal = async () => {
    const [registro] = await db.query("select * from dbbanco.tbl_sucursal;")
    return registro;
}