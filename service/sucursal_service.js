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
module.exports.buscarSucursalAll = async () => {
    const [registros] = await db.query(`
        SELECT 
            id_sucursal,
            nombre,
            telefono,
            horario,
            fk_tbl_tipo_sucursal,
            fk_tbl_ciudad,
            direccion
        FROM dbbanco.tbl_sucursal;
    `);
    return registros;
};


module.exports.buscarAllSucursal = async () => {
    const [registro] = await db.query("select * from dbbanco.tbl_sucursal;")
    return registro;
}

module.exports.actualizarSucursal = async (obj) => {
    const [result] = await db.query(
        `UPDATE dbbanco.tbl_sucursal 
         SET nombre = ?, telefono = ?, horario = ?, 
             fk_tbl_tipo_sucursal = ?, fk_tbl_ciudad = ?, direccion = ?
         WHERE id_sucursal = ?`,
        [
            obj.nombre,
            obj.telefono,
            obj.horario,
            obj.fk_tbl_tipo_sucursal,
            obj.fk_tbl_ciudad,
            obj.direccion,
            obj.id_sucursal
        ]
    );
    return result.affectedRows;
}
